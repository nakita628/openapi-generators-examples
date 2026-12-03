import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        taskId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/audit/tasks/:taskId/cancel',
    sValidator(
      'param',
      z.object({
        taskId: z
          .string()
          .regex(/[a-zA-Z0-9\-]+/)
          .min(1)
          .max(40),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/audit/suppressions/create',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        checkName: z
          .string()
          .meta({
            description:
              'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          }),
        resourceIdentifier: z
          .object({
            deviceCertificateId: z
              .intersection(
                CertificateIdSchema,
                z
                  .any()
                  .meta({ description: 'The ID of the certificate attached to the resource.' }),
              )
              .exactOptional(),
            caCertificateId: z
              .intersection(
                CertificateIdSchema,
                z
                  .any()
                  .meta({
                    description: 'The ID of the CA certificate used to authorize the certificate.',
                  }),
              )
              .exactOptional(),
            cognitoIdentityPoolId: z
              .intersection(
                CognitoIdentityPoolIdSchema,
                z.any().meta({ description: 'The ID of the Amazon Cognito identity pool.' }),
              )
              .exactOptional(),
            clientId: z
              .intersection(ClientIdSchema, z.any().meta({ description: 'The client ID.' }))
              .exactOptional(),
            policyVersionIdentifier: z
              .intersection(
                PolicyVersionIdentifierSchema,
                z
                  .any()
                  .meta({ description: 'The version of the policy associated with the resource.' }),
              )
              .exactOptional(),
            account: z
              .intersection(
                AwsAccountIdSchema,
                z.any().meta({ description: 'The account with which the resource is associated.' }),
              )
              .exactOptional(),
            iamRoleArn: z
              .intersection(
                RoleArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the IAM role that has overly permissive actions.',
                  }),
              )
              .exactOptional(),
            roleAliasArn: z
              .intersection(
                RoleAliasArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the role alias that has overly permissive actions.',
                  }),
              )
              .exactOptional(),
            issuerCertificateIdentifier: z
              .intersection(
                IssuerCertificateIdentifierSchema,
                z.any().meta({ description: 'The issuer certificate identifier.' }),
              )
              .exactOptional(),
            deviceCertificateArn: z
              .intersection(
                CertificateArnSchema,
                z.any().meta({ description: 'The ARN of the identified device certificate.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information that identifies the noncompliant resource.' }),
        expirationDate: z.iso
          .datetime({ offset: true })
          .meta({
            description: ' The epoch timestamp in seconds at which this suppression expires. ',
          })
          .exactOptional(),
        suppressIndefinitely: z
          .boolean()
          .meta({
            description: ' Indicates whether a suppression should exist indefinitely or not. ',
          })
          .exactOptional(),
        description: z
          .string()
          .regex(/[\p{Graph}\x20]*/u)
          .max(1000)
          .meta({ description: ' The description of the audit suppression. ' })
          .exactOptional(),
        clientRequestToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              ' Each audit supression must have a unique client request token. If you try to create a new audit suppression with the same token as one that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/scheduledaudits/:scheduledAuditName',
    sValidator(
      'param',
      z.object({
        scheduledAuditName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/audit/scheduledaudits/:scheduledAuditName',
    sValidator(
      'param',
      z.object({
        scheduledAuditName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        frequency: z
          .enum(['DAILY', 'WEEKLY', 'BIWEEKLY', 'MONTHLY'])
          .meta({
            description:
              'How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code> or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
          }),
        dayOfMonth: z
          .string()
          .regex(/^([1-9]|[12][0-9]|3[01])$|^LAST$/)
          .meta({
            description:
              'The day of the month on which the scheduled audit takes place. This can be "1" through "31" or "LAST". This field is required if the "frequency" parameter is set to <code>MONTHLY</code>. If days 29 to 31 are specified, and the month doesn\'t have that many days, the audit takes place on the <code>LAST</code> day of the month.',
          })
          .exactOptional(),
        dayOfWeek: z
          .enum(['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'])
          .meta({
            description:
              'The day of the week on which the scheduled audit takes place, either <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>. This field is required if the <code>frequency</code> parameter is set to <code>WEEKLY</code> or <code>BIWEEKLY</code>.',
          })
          .exactOptional(),
        targetCheckNames: z
          .array(AuditCheckNameSchema)
          .meta({
            description:
              'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          }),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata that can be used to manage the scheduled audit.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/audit/scheduledaudits/:scheduledAuditName',
    sValidator(
      'param',
      z.object({
        scheduledAuditName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/audit/scheduledaudits/:scheduledAuditName',
    sValidator(
      'param',
      z.object({
        scheduledAuditName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        frequency: z
          .enum(['DAILY', 'WEEKLY', 'BIWEEKLY', 'MONTHLY'])
          .meta({
            description:
              'How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code>, or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
          })
          .exactOptional(),
        dayOfMonth: z
          .string()
          .regex(/^([1-9]|[12][0-9]|3[01])$|^LAST$/)
          .meta({
            description:
              'The day of the month on which the scheduled audit takes place. This can be <code>1</code> through <code>31</code> or <code>LAST</code>. This field is required if the <code>frequency</code> parameter is set to <code>MONTHLY</code>. If days 29-31 are specified, and the month does not have that many days, the audit takes place on the "LAST" day of the month.',
          })
          .exactOptional(),
        dayOfWeek: z
          .enum(['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'])
          .meta({
            description:
              'The day of the week on which the scheduled audit takes place. This can be one of <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>. This field is required if the "frequency" parameter is set to <code>WEEKLY</code> or <code>BIWEEKLY</code>.',
          })
          .exactOptional(),
        targetCheckNames: z
          .array(AuditCheckNameSchema)
          .meta({
            description:
              'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/configuration',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/audit/configuration',
    sValidator('query', z.object({ deleteScheduledAudits: z.stringbool().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/audit/configuration',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        roleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the role that grants permission to IoT to access information about your devices, policies, certificates, and other items as required when performing an audit.',
          })
          .exactOptional(),
        auditNotificationTargetConfigurations: z
          .record(z.string(), AuditNotificationTargetSchema)
          .meta({
            description: 'Information about the targets to which audit notifications are sent.',
          })
          .exactOptional(),
        auditCheckConfigurations: z
          .record(z.string(), AuditCheckConfigurationSchema)
          .meta({
            description:
              "<p>Specifies which audit checks are enabled and disabled for this account. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are currently enabled.</p> <p>Some data collection might start immediately when certain checks are enabled. When a check is disabled, any data collected so far in relation to the check is deleted.</p> <p>You cannot disable a check if it's used by any scheduled audit. You must first delete the check from the scheduled audit or delete the scheduled audit itself.</p> <p>On the first call to <code>UpdateAccountAuditConfiguration</code>, this parameter is required and must specify at least one enabled check.</p>",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/audit/suppressions/delete',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        checkName: z
          .string()
          .meta({
            description:
              'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          }),
        resourceIdentifier: z
          .object({
            deviceCertificateId: z
              .intersection(
                CertificateIdSchema,
                z
                  .any()
                  .meta({ description: 'The ID of the certificate attached to the resource.' }),
              )
              .exactOptional(),
            caCertificateId: z
              .intersection(
                CertificateIdSchema,
                z
                  .any()
                  .meta({
                    description: 'The ID of the CA certificate used to authorize the certificate.',
                  }),
              )
              .exactOptional(),
            cognitoIdentityPoolId: z
              .intersection(
                CognitoIdentityPoolIdSchema,
                z.any().meta({ description: 'The ID of the Amazon Cognito identity pool.' }),
              )
              .exactOptional(),
            clientId: z
              .intersection(ClientIdSchema, z.any().meta({ description: 'The client ID.' }))
              .exactOptional(),
            policyVersionIdentifier: z
              .intersection(
                PolicyVersionIdentifierSchema,
                z
                  .any()
                  .meta({ description: 'The version of the policy associated with the resource.' }),
              )
              .exactOptional(),
            account: z
              .intersection(
                AwsAccountIdSchema,
                z.any().meta({ description: 'The account with which the resource is associated.' }),
              )
              .exactOptional(),
            iamRoleArn: z
              .intersection(
                RoleArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the IAM role that has overly permissive actions.',
                  }),
              )
              .exactOptional(),
            roleAliasArn: z
              .intersection(
                RoleAliasArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the role alias that has overly permissive actions.',
                  }),
              )
              .exactOptional(),
            issuerCertificateIdentifier: z
              .intersection(
                IssuerCertificateIdentifierSchema,
                z.any().meta({ description: 'The issuer certificate identifier.' }),
              )
              .exactOptional(),
            deviceCertificateArn: z
              .intersection(
                CertificateArnSchema,
                z.any().meta({ description: 'The ARN of the identified device certificate.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information that identifies the noncompliant resource.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/findings/:findingId',
    sValidator(
      'param',
      z.object({
        findingId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/mitigationactions/tasks/:taskId',
    sValidator(
      'param',
      z.object({
        taskId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/audit/mitigationactions/tasks/:taskId',
    sValidator(
      'param',
      z.object({
        taskId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        target: z
          .object({
            auditTaskId: z
              .intersection(
                AuditTaskIdSchema,
                z
                  .any()
                  .meta({
                    description:
                      'If the task will apply a mitigation action to findings from a specific audit, this value uniquely identifies the audit.',
                  }),
              )
              .exactOptional(),
            findingIds: z
              .intersection(
                FindingIdsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'If the task will apply a mitigation action to one or more listed findings, this value uniquely identifies those findings.',
                  }),
              )
              .exactOptional(),
            auditCheckToReasonCodeFilter: z
              .intersection(
                AuditCheckToReasonCodeFilterSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies a filter in the form of an audit check and set of reason codes that identify the findings from the audit to which the audit mitigation actions task apply.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Used in MitigationActionParams, this information identifies the target findings to which the mitigation actions are applied. Only one entry appears.',
          }),
        auditCheckToActionsMapping: z
          .record(z.string(), MitigationActionNameListSchema)
          .meta({
            description:
              'For an audit check, specifies which mitigation actions to apply. Those actions must be defined in your Amazon Web Services accounts.',
          }),
        clientRequestToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Each audit mitigation task must have a unique client request token. If you try to start a new task with the same token as a task that already exists, an exception occurs. If you omit this value, a unique client request token is generated automatically.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/audit/suppressions/describe',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        checkName: z
          .string()
          .meta({
            description:
              'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          }),
        resourceIdentifier: z
          .object({
            deviceCertificateId: z
              .intersection(
                CertificateIdSchema,
                z
                  .any()
                  .meta({ description: 'The ID of the certificate attached to the resource.' }),
              )
              .exactOptional(),
            caCertificateId: z
              .intersection(
                CertificateIdSchema,
                z
                  .any()
                  .meta({
                    description: 'The ID of the CA certificate used to authorize the certificate.',
                  }),
              )
              .exactOptional(),
            cognitoIdentityPoolId: z
              .intersection(
                CognitoIdentityPoolIdSchema,
                z.any().meta({ description: 'The ID of the Amazon Cognito identity pool.' }),
              )
              .exactOptional(),
            clientId: z
              .intersection(ClientIdSchema, z.any().meta({ description: 'The client ID.' }))
              .exactOptional(),
            policyVersionIdentifier: z
              .intersection(
                PolicyVersionIdentifierSchema,
                z
                  .any()
                  .meta({ description: 'The version of the policy associated with the resource.' }),
              )
              .exactOptional(),
            account: z
              .intersection(
                AwsAccountIdSchema,
                z.any().meta({ description: 'The account with which the resource is associated.' }),
              )
              .exactOptional(),
            iamRoleArn: z
              .intersection(
                RoleArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the IAM role that has overly permissive actions.',
                  }),
              )
              .exactOptional(),
            roleAliasArn: z
              .intersection(
                RoleAliasArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the role alias that has overly permissive actions.',
                  }),
              )
              .exactOptional(),
            issuerCertificateIdentifier: z
              .intersection(
                IssuerCertificateIdentifierSchema,
                z.any().meta({ description: 'The issuer certificate identifier.' }),
              )
              .exactOptional(),
            deviceCertificateArn: z
              .intersection(
                CertificateArnSchema,
                z.any().meta({ description: 'The ARN of the identified device certificate.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information that identifies the noncompliant resource.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/tasks/:taskId',
    sValidator(
      'param',
      z.object({
        taskId: z
          .string()
          .regex(/[a-zA-Z0-9\-]+/)
          .min(1)
          .max(40),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/audit/findings',
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        taskId: z
          .string()
          .regex(/[a-zA-Z0-9\-]+/)
          .min(1)
          .max(40)
          .meta({
            description:
              'A filter to limit results to the audit with the specified ID. You must specify either the taskId or the startTime and endTime, but not both.',
          })
          .exactOptional(),
        checkName: z
          .string()
          .meta({
            description:
              'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          })
          .exactOptional(),
        resourceIdentifier: z
          .object({
            deviceCertificateId: z
              .intersection(
                CertificateIdSchema,
                z
                  .any()
                  .meta({ description: 'The ID of the certificate attached to the resource.' }),
              )
              .exactOptional(),
            caCertificateId: z
              .intersection(
                CertificateIdSchema,
                z
                  .any()
                  .meta({
                    description: 'The ID of the CA certificate used to authorize the certificate.',
                  }),
              )
              .exactOptional(),
            cognitoIdentityPoolId: z
              .intersection(
                CognitoIdentityPoolIdSchema,
                z.any().meta({ description: 'The ID of the Amazon Cognito identity pool.' }),
              )
              .exactOptional(),
            clientId: z
              .intersection(ClientIdSchema, z.any().meta({ description: 'The client ID.' }))
              .exactOptional(),
            policyVersionIdentifier: z
              .intersection(
                PolicyVersionIdentifierSchema,
                z
                  .any()
                  .meta({ description: 'The version of the policy associated with the resource.' }),
              )
              .exactOptional(),
            account: z
              .intersection(
                AwsAccountIdSchema,
                z.any().meta({ description: 'The account with which the resource is associated.' }),
              )
              .exactOptional(),
            iamRoleArn: z
              .intersection(
                RoleArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the IAM role that has overly permissive actions.',
                  }),
              )
              .exactOptional(),
            roleAliasArn: z
              .intersection(
                RoleAliasArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the role alias that has overly permissive actions.',
                  }),
              )
              .exactOptional(),
            issuerCertificateIdentifier: z
              .intersection(
                IssuerCertificateIdentifierSchema,
                z.any().meta({ description: 'The issuer certificate identifier.' }),
              )
              .exactOptional(),
            deviceCertificateArn: z
              .intersection(
                CertificateArnSchema,
                z.any().meta({ description: 'The ARN of the identified device certificate.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information that identifies the noncompliant resource.' })
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(250)
          .meta({
            description: 'The maximum number of results to return at one time. The default is 25.',
          })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'The token for the next set of results.' })
          .exactOptional(),
        startTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'A filter to limit results to those found after the specified time. You must specify either the startTime and endTime or the taskId, but not both.',
          })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'A filter to limit results to those found before the specified time. You must specify either the startTime and endTime or the taskId, but not both.',
          })
          .exactOptional(),
        listSuppressedFindings: z
          .boolean()
          .meta({
            description:
              " Boolean flag indicating whether only the suppressed findings or the unsuppressed findings should be listed. If this parameter isn't provided, the response will list both suppressed and unsuppressed findings. ",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/mitigationactions/executions#taskId&findingId',
    sValidator(
      'query',
      z.object({
        taskId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
        actionStatus: z
          .enum(['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELED', 'SKIPPED', 'PENDING'])
          .exactOptional(),
        findingId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/mitigationactions/tasks#startTime&endTime',
    sValidator(
      'query',
      z.object({
        auditTaskId: z
          .string()
          .regex(/[a-zA-Z0-9\-]+/)
          .min(1)
          .max(40)
          .exactOptional(),
        findingId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        taskStatus: z.enum(['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELED']).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        startTime: z.iso.datetime({ offset: true }),
        endTime: z.iso.datetime({ offset: true }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/audit/suppressions/list',
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        checkName: z
          .string()
          .meta({
            description:
              'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          })
          .exactOptional(),
        resourceIdentifier: z
          .object({
            deviceCertificateId: z
              .intersection(
                CertificateIdSchema,
                z
                  .any()
                  .meta({ description: 'The ID of the certificate attached to the resource.' }),
              )
              .exactOptional(),
            caCertificateId: z
              .intersection(
                CertificateIdSchema,
                z
                  .any()
                  .meta({
                    description: 'The ID of the CA certificate used to authorize the certificate.',
                  }),
              )
              .exactOptional(),
            cognitoIdentityPoolId: z
              .intersection(
                CognitoIdentityPoolIdSchema,
                z.any().meta({ description: 'The ID of the Amazon Cognito identity pool.' }),
              )
              .exactOptional(),
            clientId: z
              .intersection(ClientIdSchema, z.any().meta({ description: 'The client ID.' }))
              .exactOptional(),
            policyVersionIdentifier: z
              .intersection(
                PolicyVersionIdentifierSchema,
                z
                  .any()
                  .meta({ description: 'The version of the policy associated with the resource.' }),
              )
              .exactOptional(),
            account: z
              .intersection(
                AwsAccountIdSchema,
                z.any().meta({ description: 'The account with which the resource is associated.' }),
              )
              .exactOptional(),
            iamRoleArn: z
              .intersection(
                RoleArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the IAM role that has overly permissive actions.',
                  }),
              )
              .exactOptional(),
            roleAliasArn: z
              .intersection(
                RoleAliasArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the role alias that has overly permissive actions.',
                  }),
              )
              .exactOptional(),
            issuerCertificateIdentifier: z
              .intersection(
                IssuerCertificateIdentifierSchema,
                z.any().meta({ description: 'The issuer certificate identifier.' }),
              )
              .exactOptional(),
            deviceCertificateArn: z
              .intersection(
                CertificateArnSchema,
                z.any().meta({ description: 'The ARN of the identified device certificate.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information that identifies the noncompliant resource.' })
          .exactOptional(),
        ascendingOrder: z
          .boolean()
          .meta({
            description:
              " Determines whether suppressions are listed in ascending order by expiration date or not. If parameter isn't provided, <code>ascendingOrder=true</code>. ",
          })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: ' The token for the next set of results. ' })
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(250)
          .meta({
            description:
              ' The maximum number of results to return at one time. The default is 25. ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/tasks#startTime&endTime',
    sValidator(
      'query',
      z.object({
        startTime: z.iso.datetime({ offset: true }),
        endTime: z.iso.datetime({ offset: true }),
        taskType: z.enum(['ON_DEMAND_AUDIT_TASK', 'SCHEDULED_AUDIT_TASK']).exactOptional(),
        taskStatus: z.enum(['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELED']).exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/relatedResources#findingId',
    sValidator(
      'query',
      z.object({
        findingId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audit/scheduledaudits',
    sValidator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/audit/tasks',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        targetCheckNames: z
          .array(AuditCheckNameSchema)
          .meta({
            description:
              'Which checks are performed during the audit. The checks you specify must be enabled for your account or an exception occurs. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/audit/suppressions/update',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        checkName: z
          .string()
          .meta({
            description:
              'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          }),
        resourceIdentifier: z
          .object({
            deviceCertificateId: z
              .intersection(
                CertificateIdSchema,
                z
                  .any()
                  .meta({ description: 'The ID of the certificate attached to the resource.' }),
              )
              .exactOptional(),
            caCertificateId: z
              .intersection(
                CertificateIdSchema,
                z
                  .any()
                  .meta({
                    description: 'The ID of the CA certificate used to authorize the certificate.',
                  }),
              )
              .exactOptional(),
            cognitoIdentityPoolId: z
              .intersection(
                CognitoIdentityPoolIdSchema,
                z.any().meta({ description: 'The ID of the Amazon Cognito identity pool.' }),
              )
              .exactOptional(),
            clientId: z
              .intersection(ClientIdSchema, z.any().meta({ description: 'The client ID.' }))
              .exactOptional(),
            policyVersionIdentifier: z
              .intersection(
                PolicyVersionIdentifierSchema,
                z
                  .any()
                  .meta({ description: 'The version of the policy associated with the resource.' }),
              )
              .exactOptional(),
            account: z
              .intersection(
                AwsAccountIdSchema,
                z.any().meta({ description: 'The account with which the resource is associated.' }),
              )
              .exactOptional(),
            iamRoleArn: z
              .intersection(
                RoleArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the IAM role that has overly permissive actions.',
                  }),
              )
              .exactOptional(),
            roleAliasArn: z
              .intersection(
                RoleAliasArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the role alias that has overly permissive actions.',
                  }),
              )
              .exactOptional(),
            issuerCertificateIdentifier: z
              .intersection(
                IssuerCertificateIdentifierSchema,
                z.any().meta({ description: 'The issuer certificate identifier.' }),
              )
              .exactOptional(),
            deviceCertificateArn: z
              .intersection(
                CertificateArnSchema,
                z.any().meta({ description: 'The ARN of the identified device certificate.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information that identifies the noncompliant resource.' }),
        expirationDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              ' The expiration date (epoch timestamp in seconds) that you want the suppression to adhere to. ',
          })
          .exactOptional(),
        suppressIndefinitely: z
          .boolean()
          .meta({
            description: ' Indicates whether a suppression should exist indefinitely or not. ',
          })
          .exactOptional(),
        description: z
          .string()
          .regex(/[\p{Graph}\x20]*/u)
          .max(1000)
          .meta({ description: ' The description of the audit suppression. ' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
