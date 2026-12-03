import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterValueExceptionSchema,
  MissingParameterValueExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ResourceNotFoundExceptionSchema,
  CreateBackupPlanOutputSchema,
  BackupPlanNameSchema,
  BackupRulesInputSchema,
  AdvancedBackupSettingsSchema,
  TagValueSchema,
  LimitExceededExceptionSchema,
  AlreadyExistsExceptionSchema,
  CreateBackupSelectionOutputSchema,
  BackupSelectionNameSchema,
  IAMRoleArnSchema,
  ResourceArnsSchema,
  ListOfTagsSchema,
  ConditionsSchema,
  DeleteBackupPlanOutputSchema,
  InvalidRequestExceptionSchema,
  ExportBackupPlanTemplateOutputSchema,
  GetBackupPlanOutputSchema,
  GetBackupPlanFromJSONOutputSchema,
  GetBackupPlanFromTemplateOutputSchema,
  GetBackupSelectionOutputSchema,
  ListBackupPlanTemplatesOutputSchema,
  ListBackupPlanVersionsOutputSchema,
  ListBackupPlansOutputSchema,
  ListBackupSelectionsOutputSchema,
  UpdateBackupPlanOutputSchema,
} from '../components'

export const backupHandler = new Hono()
  .get(
    '/backup/plans/',
    describeRoute({
      operationId: 'ListBackupPlans',
      description:
        'Returns a list of all active backup plans for an authenticated account. The list contains information such as Amazon Resource Names (ARNs), plan IDs, creation and deletion dates, version IDs, plan names, and creator request IDs.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListBackupPlansOutputSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'CreateBackupPlan',
      description:
        '<p>Creates a backup plan using a backup plan name and backup rules. A backup plan is a document that contains information that Backup uses to schedule tasks that create recovery points for resources.</p> <p>If you call <code>CreateBackupPlan</code> with a plan that already exists, you receive an <code>AlreadyExistsException</code> exception.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateBackupPlanOutputSchema) } },
        },
        '480': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '481': {
          description: 'AlreadyExistsException',
          content: { 'application/json': { schema: resolver(AlreadyExistsExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'ListBackupSelections',
      description:
        'Returns an array containing metadata of the resources associated with the target backup plan.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListBackupSelectionsOutputSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ backupPlanId: v.string() })),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'CreateBackupSelection',
      description:
        'Creates a JSON document that specifies a set of resources to assign to a backup plan. For examples, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/assigning-resources.html#assigning-resources-json">Assigning resources programmatically</a>. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateBackupSelectionOutputSchema) } },
        },
        '480': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '481': {
          description: 'AlreadyExistsException',
          content: { 'application/json': { schema: resolver(AlreadyExistsExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ backupPlanId: v.string() })),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'UpdateBackupPlan',
      description:
        'Updates an existing backup plan identified by its <code>backupPlanId</code> with the input document in JSON format. The new version is uniquely identified by a <code>VersionId</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateBackupPlanOutputSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ backupPlanId: v.string() })),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'DeleteBackupPlan',
      description:
        'Deletes a backup plan. A backup plan can only be deleted after all associated selections of resources have been deleted. Deleting a backup plan deletes the current version of a backup plan. Previous versions, if any, will still exist.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteBackupPlanOutputSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ backupPlanId: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'GetBackupSelection',
      description:
        'Returns selection metadata and a document in JSON format that specifies a list of resources that are associated with a backup plan.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetBackupSelectionOutputSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ backupPlanId: v.string(), selectionId: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'DeleteBackupSelection',
      description:
        'Deletes the resource selection associated with a backup plan that is specified by the <code>SelectionId</code>.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ backupPlanId: v.string(), selectionId: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'ExportBackupPlanTemplate',
      description: 'Returns the backup plan that is specified by the plan ID as a backup template.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ExportBackupPlanTemplateOutputSchema) },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ backupPlanId: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'GetBackupPlan',
      description:
        'Returns <code>BackupPlan</code> details for the specified <code>BackupPlanId</code>. The details are the body of a backup plan in JSON format, in addition to plan metadata.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetBackupPlanOutputSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ backupPlanId: v.string() })),
    validator('query', v.partial(v.object({ versionId: v.string() }))),
    validator(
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
    describeRoute({
      operationId: 'GetBackupPlanFromJSON',
      description: 'Returns a valid JSON document specifying a backup plan or an error.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetBackupPlanFromJSONOutputSchema) } },
        },
        '480': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'GetBackupPlanFromTemplate',
      description:
        'Returns the template specified by its <code>templateId</code> as a backup plan.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetBackupPlanFromTemplateOutputSchema) },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ templateId: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'ListBackupPlanTemplates',
      description:
        'Returns metadata of your saved backup plan templates, including the template ID, name, and the creation and deletion dates.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListBackupPlanTemplatesOutputSchema) },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'ListBackupPlanVersions',
      description:
        'Returns version metadata of your backup plans, including Amazon Resource Names (ARNs), backup plan IDs, creation and deletion dates, plan names, and version IDs.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListBackupPlanVersionsOutputSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ backupPlanId: v.string() })),
    validator(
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
    validator(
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
