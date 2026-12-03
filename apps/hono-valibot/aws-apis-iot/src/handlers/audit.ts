import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CertificateIdSchema,
  CognitoIdentityPoolIdSchema,
  ClientIdSchema,
  PolicyVersionIdentifierSchema,
  AwsAccountIdSchema,
  RoleArnSchema,
  RoleAliasArnSchema,
  IssuerCertificateIdentifierSchema,
  CertificateArnSchema,
  TagSchema,
  AuditCheckNameSchema,
  AuditTaskIdSchema,
  FindingIdsSchema,
  AuditCheckToReasonCodeFilterSchema,
  MitigationActionNameListSchema,
  AuditNotificationTargetSchema,
  AuditCheckConfigurationSchema,
} from '../components'

export const auditHandler = new Hono()
  .put(
    '/audit/mitigationactions/tasks/:taskId/cancel',
    sValidator(
      'param',
      v.object({
        taskId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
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
    '/audit/tasks/:taskId/cancel',
    sValidator(
      'param',
      v.object({
        taskId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(40),
        ),
      }),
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
  .post(
    '/audit/suppressions/create',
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
        checkName: v.pipe(
          v.string(),
          v.description(
            'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          ),
        ),
        resourceIdentifier: v.pipe(
          v.partial(
            v.object({
              deviceCertificateId: v.intersect([
                CertificateIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The ID of the certificate attached to the resource.'),
                ),
              ]),
              caCertificateId: v.intersect([
                CertificateIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The ID of the CA certificate used to authorize the certificate.'),
                ),
              ]),
              cognitoIdentityPoolId: v.intersect([
                CognitoIdentityPoolIdSchema,
                v.pipe(v.any(), v.description('The ID of the Amazon Cognito identity pool.')),
              ]),
              clientId: v.intersect([
                ClientIdSchema,
                v.pipe(v.any(), v.description('The client ID.')),
              ]),
              policyVersionIdentifier: v.intersect([
                PolicyVersionIdentifierSchema,
                v.pipe(
                  v.any(),
                  v.description('The version of the policy associated with the resource.'),
                ),
              ]),
              account: v.intersect([
                AwsAccountIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The account with which the resource is associated.'),
                ),
              ]),
              iamRoleArn: v.intersect([
                RoleArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The ARN of the IAM role that has overly permissive actions.'),
                ),
              ]),
              roleAliasArn: v.intersect([
                RoleAliasArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The ARN of the role alias that has overly permissive actions.'),
                ),
              ]),
              issuerCertificateIdentifier: v.intersect([
                IssuerCertificateIdentifierSchema,
                v.pipe(v.any(), v.description('The issuer certificate identifier.')),
              ]),
              deviceCertificateArn: v.intersect([
                CertificateArnSchema,
                v.pipe(v.any(), v.description('The ARN of the identified device certificate.')),
              ]),
            }),
          ),
          v.description('Information that identifies the noncompliant resource.'),
        ),
        expirationDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(' The epoch timestamp in seconds at which this suppression expires. '),
          ),
        ),
        suppressIndefinitely: v.optional(
          v.pipe(
            v.boolean(),
            v.description(' Indicates whether a suppression should exist indefinitely or not. '),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\p{Graph}\x20]*/u), v.maxCodePoints(1000)),
            v.description(' The description of the audit suppression. '),
          ),
        ),
        clientRequestToken: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            ' Each audit supression must have a unique client request token. If you try to create a new audit suppression with the same token as one that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/scheduledaudits/:scheduledAuditName',
    sValidator(
      'param',
      v.object({
        scheduledAuditName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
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
  .post(
    '/audit/scheduledaudits/:scheduledAuditName',
    sValidator(
      'param',
      v.object({
        scheduledAuditName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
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
    sValidator(
      'json',
      v.object({
        frequency: v.pipe(
          v.picklist(['DAILY', 'WEEKLY', 'BIWEEKLY', 'MONTHLY']),
          v.description(
            'How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code> or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
          ),
        ),
        dayOfMonth: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([1-9]|[12][0-9]|3[01])$|^LAST$/)),
            v.description(
              'The day of the month on which the scheduled audit takes place. This can be "1" through "31" or "LAST". This field is required if the "frequency" parameter is set to <code>MONTHLY</code>. If days 29 to 31 are specified, and the month doesn\'t have that many days, the audit takes place on the <code>LAST</code> day of the month.',
            ),
          ),
        ),
        dayOfWeek: v.optional(
          v.pipe(
            v.picklist(['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']),
            v.description(
              'The day of the week on which the scheduled audit takes place, either <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>. This field is required if the <code>frequency</code> parameter is set to <code>WEEKLY</code> or <code>BIWEEKLY</code>.',
            ),
          ),
        ),
        targetCheckNames: v.pipe(
          v.array(AuditCheckNameSchema),
          v.description(
            'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('Metadata that can be used to manage the scheduled audit.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/audit/scheduledaudits/:scheduledAuditName',
    sValidator(
      'param',
      v.object({
        scheduledAuditName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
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
  .patch(
    '/audit/scheduledaudits/:scheduledAuditName',
    sValidator(
      'param',
      v.object({
        scheduledAuditName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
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
    sValidator(
      'json',
      v.partial(
        v.object({
          frequency: v.pipe(
            v.picklist(['DAILY', 'WEEKLY', 'BIWEEKLY', 'MONTHLY']),
            v.description(
              'How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code>, or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
            ),
          ),
          dayOfMonth: v.pipe(
            v.pipe(v.string(), v.regex(/^([1-9]|[12][0-9]|3[01])$|^LAST$/)),
            v.description(
              'The day of the month on which the scheduled audit takes place. This can be <code>1</code> through <code>31</code> or <code>LAST</code>. This field is required if the <code>frequency</code> parameter is set to <code>MONTHLY</code>. If days 29-31 are specified, and the month does not have that many days, the audit takes place on the "LAST" day of the month.',
            ),
          ),
          dayOfWeek: v.pipe(
            v.picklist(['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']),
            v.description(
              'The day of the week on which the scheduled audit takes place. This can be one of <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>. This field is required if the "frequency" parameter is set to <code>WEEKLY</code> or <code>BIWEEKLY</code>.',
            ),
          ),
          targetCheckNames: v.pipe(
            v.array(AuditCheckNameSchema),
            v.description(
              'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/configuration',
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
    '/audit/configuration',
    sValidator(
      'query',
      v.partial(
        v.object({
          deleteScheduledAudits: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
  .patch(
    '/audit/configuration',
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
      v.partial(
        v.object({
          roleArn: v.pipe(
            v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
            v.description(
              'The Amazon Resource Name (ARN) of the role that grants permission to IoT to access information about your devices, policies, certificates, and other items as required when performing an audit.',
            ),
          ),
          auditNotificationTargetConfigurations: v.pipe(
            v.record(v.string(), AuditNotificationTargetSchema),
            v.description('Information about the targets to which audit notifications are sent.'),
          ),
          auditCheckConfigurations: v.pipe(
            v.record(v.string(), AuditCheckConfigurationSchema),
            v.description(
              "<p>Specifies which audit checks are enabled and disabled for this account. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are currently enabled.</p> <p>Some data collection might start immediately when certain checks are enabled. When a check is disabled, any data collected so far in relation to the check is deleted.</p> <p>You cannot disable a check if it's used by any scheduled audit. You must first delete the check from the scheduled audit or delete the scheduled audit itself.</p> <p>On the first call to <code>UpdateAccountAuditConfiguration</code>, this parameter is required and must specify at least one enabled check.</p>",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/audit/suppressions/delete',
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
        checkName: v.pipe(
          v.string(),
          v.description(
            'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          ),
        ),
        resourceIdentifier: v.pipe(
          v.partial(
            v.object({
              deviceCertificateId: v.intersect([
                CertificateIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The ID of the certificate attached to the resource.'),
                ),
              ]),
              caCertificateId: v.intersect([
                CertificateIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The ID of the CA certificate used to authorize the certificate.'),
                ),
              ]),
              cognitoIdentityPoolId: v.intersect([
                CognitoIdentityPoolIdSchema,
                v.pipe(v.any(), v.description('The ID of the Amazon Cognito identity pool.')),
              ]),
              clientId: v.intersect([
                ClientIdSchema,
                v.pipe(v.any(), v.description('The client ID.')),
              ]),
              policyVersionIdentifier: v.intersect([
                PolicyVersionIdentifierSchema,
                v.pipe(
                  v.any(),
                  v.description('The version of the policy associated with the resource.'),
                ),
              ]),
              account: v.intersect([
                AwsAccountIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The account with which the resource is associated.'),
                ),
              ]),
              iamRoleArn: v.intersect([
                RoleArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The ARN of the IAM role that has overly permissive actions.'),
                ),
              ]),
              roleAliasArn: v.intersect([
                RoleAliasArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The ARN of the role alias that has overly permissive actions.'),
                ),
              ]),
              issuerCertificateIdentifier: v.intersect([
                IssuerCertificateIdentifierSchema,
                v.pipe(v.any(), v.description('The issuer certificate identifier.')),
              ]),
              deviceCertificateArn: v.intersect([
                CertificateArnSchema,
                v.pipe(v.any(), v.description('The ARN of the identified device certificate.')),
              ]),
            }),
          ),
          v.description('Information that identifies the noncompliant resource.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/findings/:findingId',
    sValidator(
      'param',
      v.object({
        findingId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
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
    '/audit/mitigationactions/tasks/:taskId',
    sValidator(
      'param',
      v.object({
        taskId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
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
  .post(
    '/audit/mitigationactions/tasks/:taskId',
    sValidator(
      'param',
      v.object({
        taskId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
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
    sValidator(
      'json',
      v.object({
        target: v.pipe(
          v.partial(
            v.object({
              auditTaskId: v.intersect([
                AuditTaskIdSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'If the task will apply a mitigation action to findings from a specific audit, this value uniquely identifies the audit.',
                  ),
                ),
              ]),
              findingIds: v.intersect([
                FindingIdsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'If the task will apply a mitigation action to one or more listed findings, this value uniquely identifies those findings.',
                  ),
                ),
              ]),
              auditCheckToReasonCodeFilter: v.intersect([
                AuditCheckToReasonCodeFilterSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifies a filter in the form of an audit check and set of reason codes that identify the findings from the audit to which the audit mitigation actions task apply.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Used in MitigationActionParams, this information identifies the target findings to which the mitigation actions are applied. Only one entry appears.',
          ),
        ),
        auditCheckToActionsMapping: v.pipe(
          v.record(v.string(), MitigationActionNameListSchema),
          v.description(
            'For an audit check, specifies which mitigation actions to apply. Those actions must be defined in your Amazon Web Services accounts.',
          ),
        ),
        clientRequestToken: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'Each audit mitigation task must have a unique client request token. If you try to start a new task with the same token as a task that already exists, an exception occurs. If you omit this value, a unique client request token is generated automatically.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/audit/suppressions/describe',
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
        checkName: v.pipe(
          v.string(),
          v.description(
            'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          ),
        ),
        resourceIdentifier: v.pipe(
          v.partial(
            v.object({
              deviceCertificateId: v.intersect([
                CertificateIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The ID of the certificate attached to the resource.'),
                ),
              ]),
              caCertificateId: v.intersect([
                CertificateIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The ID of the CA certificate used to authorize the certificate.'),
                ),
              ]),
              cognitoIdentityPoolId: v.intersect([
                CognitoIdentityPoolIdSchema,
                v.pipe(v.any(), v.description('The ID of the Amazon Cognito identity pool.')),
              ]),
              clientId: v.intersect([
                ClientIdSchema,
                v.pipe(v.any(), v.description('The client ID.')),
              ]),
              policyVersionIdentifier: v.intersect([
                PolicyVersionIdentifierSchema,
                v.pipe(
                  v.any(),
                  v.description('The version of the policy associated with the resource.'),
                ),
              ]),
              account: v.intersect([
                AwsAccountIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The account with which the resource is associated.'),
                ),
              ]),
              iamRoleArn: v.intersect([
                RoleArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The ARN of the IAM role that has overly permissive actions.'),
                ),
              ]),
              roleAliasArn: v.intersect([
                RoleAliasArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The ARN of the role alias that has overly permissive actions.'),
                ),
              ]),
              issuerCertificateIdentifier: v.intersect([
                IssuerCertificateIdentifierSchema,
                v.pipe(v.any(), v.description('The issuer certificate identifier.')),
              ]),
              deviceCertificateArn: v.intersect([
                CertificateArnSchema,
                v.pipe(v.any(), v.description('The ARN of the identified device certificate.')),
              ]),
            }),
          ),
          v.description('Information that identifies the noncompliant resource.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/tasks/:taskId',
    sValidator(
      'param',
      v.object({
        taskId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(40),
        ),
      }),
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
  .post(
    '/audit/findings',
    sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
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
      v.partial(
        v.object({
          taskId: v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z0-9\-]+/), v.minCodePoints(1), v.maxCodePoints(40)),
            v.description(
              'A filter to limit results to the audit with the specified ID. You must specify either the taskId or the startTime and endTime, but not both.',
            ),
          ),
          checkName: v.pipe(
            v.string(),
            v.description(
              'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
            ),
          ),
          resourceIdentifier: v.pipe(
            v.partial(
              v.object({
                deviceCertificateId: v.intersect([
                  CertificateIdSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ID of the certificate attached to the resource.'),
                  ),
                ]),
                caCertificateId: v.intersect([
                  CertificateIdSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ID of the CA certificate used to authorize the certificate.',
                    ),
                  ),
                ]),
                cognitoIdentityPoolId: v.intersect([
                  CognitoIdentityPoolIdSchema,
                  v.pipe(v.any(), v.description('The ID of the Amazon Cognito identity pool.')),
                ]),
                clientId: v.intersect([
                  ClientIdSchema,
                  v.pipe(v.any(), v.description('The client ID.')),
                ]),
                policyVersionIdentifier: v.intersect([
                  PolicyVersionIdentifierSchema,
                  v.pipe(
                    v.any(),
                    v.description('The version of the policy associated with the resource.'),
                  ),
                ]),
                account: v.intersect([
                  AwsAccountIdSchema,
                  v.pipe(
                    v.any(),
                    v.description('The account with which the resource is associated.'),
                  ),
                ]),
                iamRoleArn: v.intersect([
                  RoleArnSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ARN of the IAM role that has overly permissive actions.'),
                  ),
                ]),
                roleAliasArn: v.intersect([
                  RoleAliasArnSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ARN of the role alias that has overly permissive actions.'),
                  ),
                ]),
                issuerCertificateIdentifier: v.intersect([
                  IssuerCertificateIdentifierSchema,
                  v.pipe(v.any(), v.description('The issuer certificate identifier.')),
                ]),
                deviceCertificateArn: v.intersect([
                  CertificateArnSchema,
                  v.pipe(v.any(), v.description('The ARN of the identified device certificate.')),
                ]),
              }),
            ),
            v.description('Information that identifies the noncompliant resource.'),
          ),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
            v.description(
              'The maximum number of results to return at one time. The default is 25.',
            ),
          ),
          nextToken: v.pipe(v.string(), v.description('The token for the next set of results.')),
          startTime: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'A filter to limit results to those found after the specified time. You must specify either the startTime and endTime or the taskId, but not both.',
            ),
          ),
          endTime: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'A filter to limit results to those found before the specified time. You must specify either the startTime and endTime or the taskId, but not both.',
            ),
          ),
          listSuppressedFindings: v.pipe(
            v.boolean(),
            v.description(
              " Boolean flag indicating whether only the suppressed findings or the unsuppressed findings should be listed. If this parameter isn't provided, the response will list both suppressed and unsuppressed findings. ",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/mitigationactions/executions#taskId&findingId',
    sValidator(
      'query',
      v.object({
        taskId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        actionStatus: v.optional(
          v.picklist(['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELED', 'SKIPPED', 'PENDING']),
        ),
        findingId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        nextToken: v.optional(v.string()),
      }),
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
    '/audit/mitigationactions/tasks#startTime&endTime',
    sValidator(
      'query',
      v.object({
        auditTaskId: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9\-]+/), v.minCodePoints(1), v.maxCodePoints(40)),
        ),
        findingId: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
        taskStatus: v.optional(v.picklist(['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELED'])),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        nextToken: v.optional(v.string()),
        startTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        endTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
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
  .post(
    '/audit/suppressions/list',
    sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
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
      v.partial(
        v.object({
          checkName: v.pipe(
            v.string(),
            v.description(
              'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
            ),
          ),
          resourceIdentifier: v.pipe(
            v.partial(
              v.object({
                deviceCertificateId: v.intersect([
                  CertificateIdSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ID of the certificate attached to the resource.'),
                  ),
                ]),
                caCertificateId: v.intersect([
                  CertificateIdSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ID of the CA certificate used to authorize the certificate.',
                    ),
                  ),
                ]),
                cognitoIdentityPoolId: v.intersect([
                  CognitoIdentityPoolIdSchema,
                  v.pipe(v.any(), v.description('The ID of the Amazon Cognito identity pool.')),
                ]),
                clientId: v.intersect([
                  ClientIdSchema,
                  v.pipe(v.any(), v.description('The client ID.')),
                ]),
                policyVersionIdentifier: v.intersect([
                  PolicyVersionIdentifierSchema,
                  v.pipe(
                    v.any(),
                    v.description('The version of the policy associated with the resource.'),
                  ),
                ]),
                account: v.intersect([
                  AwsAccountIdSchema,
                  v.pipe(
                    v.any(),
                    v.description('The account with which the resource is associated.'),
                  ),
                ]),
                iamRoleArn: v.intersect([
                  RoleArnSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ARN of the IAM role that has overly permissive actions.'),
                  ),
                ]),
                roleAliasArn: v.intersect([
                  RoleAliasArnSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ARN of the role alias that has overly permissive actions.'),
                  ),
                ]),
                issuerCertificateIdentifier: v.intersect([
                  IssuerCertificateIdentifierSchema,
                  v.pipe(v.any(), v.description('The issuer certificate identifier.')),
                ]),
                deviceCertificateArn: v.intersect([
                  CertificateArnSchema,
                  v.pipe(v.any(), v.description('The ARN of the identified device certificate.')),
                ]),
              }),
            ),
            v.description('Information that identifies the noncompliant resource.'),
          ),
          ascendingOrder: v.pipe(
            v.boolean(),
            v.description(
              " Determines whether suppressions are listed in ascending order by expiration date or not. If parameter isn't provided, <code>ascendingOrder=true</code>. ",
            ),
          ),
          nextToken: v.pipe(v.string(), v.description(' The token for the next set of results. ')),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
            v.description(
              ' The maximum number of results to return at one time. The default is 25. ',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/tasks#startTime&endTime',
    sValidator(
      'query',
      v.object({
        startTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        endTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        taskType: v.optional(v.picklist(['ON_DEMAND_AUDIT_TASK', 'SCHEDULED_AUDIT_TASK'])),
        taskStatus: v.optional(v.picklist(['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELED'])),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
      }),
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
    '/audit/relatedResources#findingId',
    sValidator(
      'query',
      v.object({
        findingId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
      }),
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
    '/audit/scheduledaudits',
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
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
  .post(
    '/audit/tasks',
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
        targetCheckNames: v.pipe(
          v.array(AuditCheckNameSchema),
          v.description(
            'Which checks are performed during the audit. The checks you specify must be enabled for your account or an exception occurs. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/audit/suppressions/update',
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
        checkName: v.pipe(
          v.string(),
          v.description(
            'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          ),
        ),
        resourceIdentifier: v.pipe(
          v.partial(
            v.object({
              deviceCertificateId: v.intersect([
                CertificateIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The ID of the certificate attached to the resource.'),
                ),
              ]),
              caCertificateId: v.intersect([
                CertificateIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The ID of the CA certificate used to authorize the certificate.'),
                ),
              ]),
              cognitoIdentityPoolId: v.intersect([
                CognitoIdentityPoolIdSchema,
                v.pipe(v.any(), v.description('The ID of the Amazon Cognito identity pool.')),
              ]),
              clientId: v.intersect([
                ClientIdSchema,
                v.pipe(v.any(), v.description('The client ID.')),
              ]),
              policyVersionIdentifier: v.intersect([
                PolicyVersionIdentifierSchema,
                v.pipe(
                  v.any(),
                  v.description('The version of the policy associated with the resource.'),
                ),
              ]),
              account: v.intersect([
                AwsAccountIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The account with which the resource is associated.'),
                ),
              ]),
              iamRoleArn: v.intersect([
                RoleArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The ARN of the IAM role that has overly permissive actions.'),
                ),
              ]),
              roleAliasArn: v.intersect([
                RoleAliasArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The ARN of the role alias that has overly permissive actions.'),
                ),
              ]),
              issuerCertificateIdentifier: v.intersect([
                IssuerCertificateIdentifierSchema,
                v.pipe(v.any(), v.description('The issuer certificate identifier.')),
              ]),
              deviceCertificateArn: v.intersect([
                CertificateArnSchema,
                v.pipe(v.any(), v.description('The ARN of the identified device certificate.')),
              ]),
            }),
          ),
          v.description('Information that identifies the noncompliant resource.'),
        ),
        expirationDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              ' The expiration date (epoch timestamp in seconds) that you want the suppression to adhere to. ',
            ),
          ),
        ),
        suppressIndefinitely: v.optional(
          v.pipe(
            v.boolean(),
            v.description(' Indicates whether a suppression should exist indefinitely or not. '),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\p{Graph}\x20]*/u), v.maxCodePoints(1000)),
            v.description(' The description of the audit suppression. '),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
