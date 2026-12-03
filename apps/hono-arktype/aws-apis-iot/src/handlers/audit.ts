import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        taskId: type('string')
          .and(/[a-zA-Z0-9_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
  .put(
    '/audit/tasks/:taskId/cancel',
    sValidator(
      'param',
      type({
        taskId: type('string')
          .and(/[a-zA-Z0-9\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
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
    '/audit/suppressions/create',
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
        checkName: type('string').describe(
          'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
        ),
        resourceIdentifier: type({
          'deviceCertificateId?': type(CertificateIdSchema).and(
            type('unknown').describe('The ID of the certificate attached to the resource.'),
          ),
          'caCertificateId?': type(CertificateIdSchema).and(
            type('unknown').describe(
              'The ID of the CA certificate used to authorize the certificate.',
            ),
          ),
          'cognitoIdentityPoolId?': type(CognitoIdentityPoolIdSchema).and(
            type('unknown').describe('The ID of the Amazon Cognito identity pool.'),
          ),
          'clientId?': type(ClientIdSchema).and(type('unknown').describe('The client ID.')),
          'policyVersionIdentifier?': type(PolicyVersionIdentifierSchema).and(
            type('unknown').describe('The version of the policy associated with the resource.'),
          ),
          'account?': type(AwsAccountIdSchema).and(
            type('unknown').describe('The account with which the resource is associated.'),
          ),
          'iamRoleArn?': type(RoleArnSchema).and(
            type('unknown').describe('The ARN of the IAM role that has overly permissive actions.'),
          ),
          'roleAliasArn?': type(RoleAliasArnSchema).and(
            type('unknown').describe(
              'The ARN of the role alias that has overly permissive actions.',
            ),
          ),
          'issuerCertificateIdentifier?': type(IssuerCertificateIdentifierSchema).and(
            type('unknown').describe('The issuer certificate identifier.'),
          ),
          'deviceCertificateArn?': type(CertificateArnSchema).and(
            type('unknown').describe('The ARN of the identified device certificate.'),
          ),
        }).describe('Information that identifies the noncompliant resource.'),
        'expirationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(' The epoch timestamp in seconds at which this suppression expires. '),
        'suppressIndefinitely?': type('boolean').describe(
          ' Indicates whether a suppression should exist indefinitely or not. ',
        ),
        'description?': type('string')
          .and(/[\p{Graph}\x20]*/u)
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(' The description of the audit suppression. '),
        clientRequestToken: type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            ' Each audit supression must have a unique client request token. If you try to create a new audit suppression with the same token as one that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/scheduledaudits/:scheduledAuditName',
    sValidator(
      'param',
      type({
        scheduledAuditName: type('string')
          .and(/[a-zA-Z0-9_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    '/audit/scheduledaudits/:scheduledAuditName',
    sValidator(
      'param',
      type({
        scheduledAuditName: type('string')
          .and(/[a-zA-Z0-9_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    sValidator(
      'json',
      type({
        frequency: type("'DAILY' | 'WEEKLY' | 'BIWEEKLY' | 'MONTHLY'").describe(
          'How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code> or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
        ),
        'dayOfMonth?': type('string')
          .and(/^([1-9]|[12][0-9]|3[01])$|^LAST$/)
          .describe(
            'The day of the month on which the scheduled audit takes place. This can be "1" through "31" or "LAST". This field is required if the "frequency" parameter is set to <code>MONTHLY</code>. If days 29 to 31 are specified, and the month doesn\'t have that many days, the audit takes place on the <code>LAST</code> day of the month.',
          ),
        'dayOfWeek?': type("'SUN' | 'MON' | 'TUE' | 'WED' | 'THU' | 'FRI' | 'SAT'").describe(
          'The day of the week on which the scheduled audit takes place, either <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>. This field is required if the <code>frequency</code> parameter is set to <code>WEEKLY</code> or <code>BIWEEKLY</code>.',
        ),
        targetCheckNames: type(AuditCheckNameSchema)
          .array()
          .describe(
            'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          ),
        'tags?': type(TagSchema)
          .array()
          .describe('Metadata that can be used to manage the scheduled audit.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/audit/scheduledaudits/:scheduledAuditName',
    sValidator(
      'param',
      type({
        scheduledAuditName: type('string')
          .and(/[a-zA-Z0-9_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
  .patch(
    '/audit/scheduledaudits/:scheduledAuditName',
    sValidator(
      'param',
      type({
        scheduledAuditName: type('string')
          .and(/[a-zA-Z0-9_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    sValidator(
      'json',
      type({
        'frequency?': type("'DAILY' | 'WEEKLY' | 'BIWEEKLY' | 'MONTHLY'").describe(
          'How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code>, or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
        ),
        'dayOfMonth?': type('string')
          .and(/^([1-9]|[12][0-9]|3[01])$|^LAST$/)
          .describe(
            'The day of the month on which the scheduled audit takes place. This can be <code>1</code> through <code>31</code> or <code>LAST</code>. This field is required if the <code>frequency</code> parameter is set to <code>MONTHLY</code>. If days 29-31 are specified, and the month does not have that many days, the audit takes place on the "LAST" day of the month.',
          ),
        'dayOfWeek?': type("'SUN' | 'MON' | 'TUE' | 'WED' | 'THU' | 'FRI' | 'SAT'").describe(
          'The day of the week on which the scheduled audit takes place. This can be one of <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>. This field is required if the "frequency" parameter is set to <code>WEEKLY</code> or <code>BIWEEKLY</code>.',
        ),
        'targetCheckNames?': type(AuditCheckNameSchema)
          .array()
          .describe(
            'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/configuration',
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
    '/audit/configuration',
    sValidator(
      'query',
      type({
        'deleteScheduledAudits?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
  .patch(
    '/audit/configuration',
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
        'roleArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the role that grants permission to IoT to access information about your devices, policies, certificates, and other items as required when performing an audit.',
          ),
        'auditNotificationTargetConfigurations?': type({
          '[string]': AuditNotificationTargetSchema,
        }).describe('Information about the targets to which audit notifications are sent.'),
        'auditCheckConfigurations?': type({ '[string]': AuditCheckConfigurationSchema }).describe(
          "<p>Specifies which audit checks are enabled and disabled for this account. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are currently enabled.</p> <p>Some data collection might start immediately when certain checks are enabled. When a check is disabled, any data collected so far in relation to the check is deleted.</p> <p>You cannot disable a check if it's used by any scheduled audit. You must first delete the check from the scheduled audit or delete the scheduled audit itself.</p> <p>On the first call to <code>UpdateAccountAuditConfiguration</code>, this parameter is required and must specify at least one enabled check.</p>",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/audit/suppressions/delete',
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
        checkName: type('string').describe(
          'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
        ),
        resourceIdentifier: type({
          'deviceCertificateId?': type(CertificateIdSchema).and(
            type('unknown').describe('The ID of the certificate attached to the resource.'),
          ),
          'caCertificateId?': type(CertificateIdSchema).and(
            type('unknown').describe(
              'The ID of the CA certificate used to authorize the certificate.',
            ),
          ),
          'cognitoIdentityPoolId?': type(CognitoIdentityPoolIdSchema).and(
            type('unknown').describe('The ID of the Amazon Cognito identity pool.'),
          ),
          'clientId?': type(ClientIdSchema).and(type('unknown').describe('The client ID.')),
          'policyVersionIdentifier?': type(PolicyVersionIdentifierSchema).and(
            type('unknown').describe('The version of the policy associated with the resource.'),
          ),
          'account?': type(AwsAccountIdSchema).and(
            type('unknown').describe('The account with which the resource is associated.'),
          ),
          'iamRoleArn?': type(RoleArnSchema).and(
            type('unknown').describe('The ARN of the IAM role that has overly permissive actions.'),
          ),
          'roleAliasArn?': type(RoleAliasArnSchema).and(
            type('unknown').describe(
              'The ARN of the role alias that has overly permissive actions.',
            ),
          ),
          'issuerCertificateIdentifier?': type(IssuerCertificateIdentifierSchema).and(
            type('unknown').describe('The issuer certificate identifier.'),
          ),
          'deviceCertificateArn?': type(CertificateArnSchema).and(
            type('unknown').describe('The ARN of the identified device certificate.'),
          ),
        }).describe('Information that identifies the noncompliant resource.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/findings/:findingId',
    sValidator(
      'param',
      type({
        findingId: type('string')
          .and(/[a-zA-Z0-9_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
  .get(
    '/audit/mitigationactions/tasks/:taskId',
    sValidator(
      'param',
      type({
        taskId: type('string')
          .and(/[a-zA-Z0-9_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    '/audit/mitigationactions/tasks/:taskId',
    sValidator(
      'param',
      type({
        taskId: type('string')
          .and(/[a-zA-Z0-9_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    sValidator(
      'json',
      type({
        target: type({
          'auditTaskId?': type(AuditTaskIdSchema).and(
            type('unknown').describe(
              'If the task will apply a mitigation action to findings from a specific audit, this value uniquely identifies the audit.',
            ),
          ),
          'findingIds?': type(FindingIdsSchema).and(
            type('unknown').describe(
              'If the task will apply a mitigation action to one or more listed findings, this value uniquely identifies those findings.',
            ),
          ),
          'auditCheckToReasonCodeFilter?': type(AuditCheckToReasonCodeFilterSchema).and(
            type('unknown').describe(
              'Specifies a filter in the form of an audit check and set of reason codes that identify the findings from the audit to which the audit mitigation actions task apply.',
            ),
          ),
        }).describe(
          'Used in MitigationActionParams, this information identifies the target findings to which the mitigation actions are applied. Only one entry appears.',
        ),
        auditCheckToActionsMapping: type({ '[string]': MitigationActionNameListSchema }).describe(
          'For an audit check, specifies which mitigation actions to apply. Those actions must be defined in your Amazon Web Services accounts.',
        ),
        clientRequestToken: type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Each audit mitigation task must have a unique client request token. If you try to start a new task with the same token as a task that already exists, an exception occurs. If you omit this value, a unique client request token is generated automatically.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/audit/suppressions/describe',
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
        checkName: type('string').describe(
          'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
        ),
        resourceIdentifier: type({
          'deviceCertificateId?': type(CertificateIdSchema).and(
            type('unknown').describe('The ID of the certificate attached to the resource.'),
          ),
          'caCertificateId?': type(CertificateIdSchema).and(
            type('unknown').describe(
              'The ID of the CA certificate used to authorize the certificate.',
            ),
          ),
          'cognitoIdentityPoolId?': type(CognitoIdentityPoolIdSchema).and(
            type('unknown').describe('The ID of the Amazon Cognito identity pool.'),
          ),
          'clientId?': type(ClientIdSchema).and(type('unknown').describe('The client ID.')),
          'policyVersionIdentifier?': type(PolicyVersionIdentifierSchema).and(
            type('unknown').describe('The version of the policy associated with the resource.'),
          ),
          'account?': type(AwsAccountIdSchema).and(
            type('unknown').describe('The account with which the resource is associated.'),
          ),
          'iamRoleArn?': type(RoleArnSchema).and(
            type('unknown').describe('The ARN of the IAM role that has overly permissive actions.'),
          ),
          'roleAliasArn?': type(RoleAliasArnSchema).and(
            type('unknown').describe(
              'The ARN of the role alias that has overly permissive actions.',
            ),
          ),
          'issuerCertificateIdentifier?': type(IssuerCertificateIdentifierSchema).and(
            type('unknown').describe('The issuer certificate identifier.'),
          ),
          'deviceCertificateArn?': type(CertificateArnSchema).and(
            type('unknown').describe('The ARN of the identified device certificate.'),
          ),
        }).describe('Information that identifies the noncompliant resource.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/tasks/:taskId',
    sValidator(
      'param',
      type({
        taskId: type('string')
          .and(/[a-zA-Z0-9\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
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
    '/audit/findings',
    sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
        'taskId?': type('string')
          .and(/[a-zA-Z0-9\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe(
            'A filter to limit results to the audit with the specified ID. You must specify either the taskId or the startTime and endTime, but not both.',
          ),
        'checkName?': type('string').describe(
          'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
        ),
        'resourceIdentifier?': type({
          'deviceCertificateId?': type(CertificateIdSchema).and(
            type('unknown').describe('The ID of the certificate attached to the resource.'),
          ),
          'caCertificateId?': type(CertificateIdSchema).and(
            type('unknown').describe(
              'The ID of the CA certificate used to authorize the certificate.',
            ),
          ),
          'cognitoIdentityPoolId?': type(CognitoIdentityPoolIdSchema).and(
            type('unknown').describe('The ID of the Amazon Cognito identity pool.'),
          ),
          'clientId?': type(ClientIdSchema).and(type('unknown').describe('The client ID.')),
          'policyVersionIdentifier?': type(PolicyVersionIdentifierSchema).and(
            type('unknown').describe('The version of the policy associated with the resource.'),
          ),
          'account?': type(AwsAccountIdSchema).and(
            type('unknown').describe('The account with which the resource is associated.'),
          ),
          'iamRoleArn?': type(RoleArnSchema).and(
            type('unknown').describe('The ARN of the IAM role that has overly permissive actions.'),
          ),
          'roleAliasArn?': type(RoleAliasArnSchema).and(
            type('unknown').describe(
              'The ARN of the role alias that has overly permissive actions.',
            ),
          ),
          'issuerCertificateIdentifier?': type(IssuerCertificateIdentifierSchema).and(
            type('unknown').describe('The issuer certificate identifier.'),
          ),
          'deviceCertificateArn?': type(CertificateArnSchema).and(
            type('unknown').describe('The ARN of the identified device certificate.'),
          ),
        }).describe('Information that identifies the noncompliant resource.'),
        'maxResults?': type('number.integer >= 1 & number.integer <= 250').describe(
          'The maximum number of results to return at one time. The default is 25.',
        ),
        'nextToken?': type('string').describe('The token for the next set of results.'),
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'A filter to limit results to those found after the specified time. You must specify either the startTime and endTime or the taskId, but not both.',
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'A filter to limit results to those found before the specified time. You must specify either the startTime and endTime or the taskId, but not both.',
        ),
        'listSuppressedFindings?': type('boolean').describe(
          " Boolean flag indicating whether only the suppressed findings or the unsuppressed findings should be listed. If this parameter isn't provided, the response will list both suppressed and unsuppressed findings. ",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/mitigationactions/executions#taskId&findingId',
    sValidator(
      'query',
      type({
        taskId: type('string')
          .and(/[a-zA-Z0-9_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'actionStatus?':
          "'IN_PROGRESS' | 'COMPLETED' | 'FAILED' | 'CANCELED' | 'SKIPPED' | 'PENDING'",
        findingId: type('string')
          .and(/[a-zA-Z0-9_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'nextToken?': 'string',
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
  .get(
    '/audit/mitigationactions/tasks#startTime&endTime',
    sValidator(
      'query',
      type({
        'auditTaskId?': type('string')
          .and(/[a-zA-Z0-9\-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        'findingId?': type('string')
          .and(/[a-zA-Z0-9_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'taskStatus?': "'IN_PROGRESS' | 'COMPLETED' | 'FAILED' | 'CANCELED'",
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'nextToken?': 'string',
        startTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        endTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
    '/audit/suppressions/list',
    sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
        'checkName?': type('string').describe(
          'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
        ),
        'resourceIdentifier?': type({
          'deviceCertificateId?': type(CertificateIdSchema).and(
            type('unknown').describe('The ID of the certificate attached to the resource.'),
          ),
          'caCertificateId?': type(CertificateIdSchema).and(
            type('unknown').describe(
              'The ID of the CA certificate used to authorize the certificate.',
            ),
          ),
          'cognitoIdentityPoolId?': type(CognitoIdentityPoolIdSchema).and(
            type('unknown').describe('The ID of the Amazon Cognito identity pool.'),
          ),
          'clientId?': type(ClientIdSchema).and(type('unknown').describe('The client ID.')),
          'policyVersionIdentifier?': type(PolicyVersionIdentifierSchema).and(
            type('unknown').describe('The version of the policy associated with the resource.'),
          ),
          'account?': type(AwsAccountIdSchema).and(
            type('unknown').describe('The account with which the resource is associated.'),
          ),
          'iamRoleArn?': type(RoleArnSchema).and(
            type('unknown').describe('The ARN of the IAM role that has overly permissive actions.'),
          ),
          'roleAliasArn?': type(RoleAliasArnSchema).and(
            type('unknown').describe(
              'The ARN of the role alias that has overly permissive actions.',
            ),
          ),
          'issuerCertificateIdentifier?': type(IssuerCertificateIdentifierSchema).and(
            type('unknown').describe('The issuer certificate identifier.'),
          ),
          'deviceCertificateArn?': type(CertificateArnSchema).and(
            type('unknown').describe('The ARN of the identified device certificate.'),
          ),
        }).describe('Information that identifies the noncompliant resource.'),
        'ascendingOrder?': type('boolean').describe(
          " Determines whether suppressions are listed in ascending order by expiration date or not. If parameter isn't provided, <code>ascendingOrder=true</code>. ",
        ),
        'nextToken?': type('string').describe(' The token for the next set of results. '),
        'maxResults?': type('number.integer >= 1 & number.integer <= 250').describe(
          ' The maximum number of results to return at one time. The default is 25. ',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/tasks#startTime&endTime',
    sValidator(
      'query',
      type({
        startTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        endTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'taskType?': "'ON_DEMAND_AUDIT_TASK' | 'SCHEDULED_AUDIT_TASK'",
        'taskStatus?': "'IN_PROGRESS' | 'COMPLETED' | 'FAILED' | 'CANCELED'",
        'nextToken?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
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
  .get(
    '/audit/relatedResources#findingId',
    sValidator(
      'query',
      type({
        findingId: type('string')
          .and(/[a-zA-Z0-9_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'nextToken?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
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
  .get(
    '/audit/scheduledaudits',
    sValidator(
      'query',
      type({
        'nextToken?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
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
    '/audit/tasks',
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
        targetCheckNames: type(AuditCheckNameSchema)
          .array()
          .describe(
            'Which checks are performed during the audit. The checks you specify must be enabled for your account or an exception occurs. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/audit/suppressions/update',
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
        checkName: type('string').describe(
          'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
        ),
        resourceIdentifier: type({
          'deviceCertificateId?': type(CertificateIdSchema).and(
            type('unknown').describe('The ID of the certificate attached to the resource.'),
          ),
          'caCertificateId?': type(CertificateIdSchema).and(
            type('unknown').describe(
              'The ID of the CA certificate used to authorize the certificate.',
            ),
          ),
          'cognitoIdentityPoolId?': type(CognitoIdentityPoolIdSchema).and(
            type('unknown').describe('The ID of the Amazon Cognito identity pool.'),
          ),
          'clientId?': type(ClientIdSchema).and(type('unknown').describe('The client ID.')),
          'policyVersionIdentifier?': type(PolicyVersionIdentifierSchema).and(
            type('unknown').describe('The version of the policy associated with the resource.'),
          ),
          'account?': type(AwsAccountIdSchema).and(
            type('unknown').describe('The account with which the resource is associated.'),
          ),
          'iamRoleArn?': type(RoleArnSchema).and(
            type('unknown').describe('The ARN of the IAM role that has overly permissive actions.'),
          ),
          'roleAliasArn?': type(RoleAliasArnSchema).and(
            type('unknown').describe(
              'The ARN of the role alias that has overly permissive actions.',
            ),
          ),
          'issuerCertificateIdentifier?': type(IssuerCertificateIdentifierSchema).and(
            type('unknown').describe('The issuer certificate identifier.'),
          ),
          'deviceCertificateArn?': type(CertificateArnSchema).and(
            type('unknown').describe('The ARN of the identified device certificate.'),
          ),
        }).describe('Information that identifies the noncompliant resource.'),
        'expirationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          ' The expiration date (epoch timestamp in seconds) that you want the suppression to adhere to. ',
        ),
        'suppressIndefinitely?': type('boolean').describe(
          ' Indicates whether a suppression should exist indefinitely or not. ',
        ),
        'description?': type('string')
          .and(/[\p{Graph}\x20]*/u)
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(' The description of the audit suppression. '),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
