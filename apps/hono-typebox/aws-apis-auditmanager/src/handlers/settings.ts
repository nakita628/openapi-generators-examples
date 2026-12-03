import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AssessmentReportDestinationTypeSchema,
  S3UrlSchema,
  RoleSchema,
  DeleteResourcesSchema,
} from '../components'

export const settingsHandler = new Hono()
  .get(
    '/settings/:attribute',
    tbValidator(
      'param',
      Type.Object({
        attribute: Type.Union([
          Type.Literal('ALL'),
          Type.Literal('IS_AWS_ORG_ENABLED'),
          Type.Literal('SNS_TOPIC'),
          Type.Literal('DEFAULT_ASSESSMENT_REPORTS_DESTINATION'),
          Type.Literal('DEFAULT_PROCESS_OWNERS'),
          Type.Literal('EVIDENCE_FINDER_ENABLEMENT'),
          Type.Literal('DEREGISTRATION_POLICY'),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        snsTopic: Type.Optional(
          Type.String({
            pattern: '^arn:.*:sns:.*|NONE',
            minLength: 4,
            maxLength: 2048,
            description:
              ' The Amazon Simple Notification Service (Amazon SNS) topic that Audit Manager sends notifications to. ',
          }),
        ),
        defaultAssessmentReportsDestination: Type.Optional(
          Type.Object(
            {
              destinationType: Type.Optional(
                Type.Intersect([
                  AssessmentReportDestinationTypeSchema,
                  Type.Any({ description: ' The destination type, such as Amazon S3. ' }),
                ]),
              ),
              destination: Type.Optional(
                Type.Intersect([
                  S3UrlSchema,
                  Type.Any({ description: ' The destination of the assessment report. ' }),
                ]),
              ),
            },
            {
              description:
                ' The location where Audit Manager saves assessment reports for the given assessment. ',
            },
          ),
        ),
        defaultProcessOwners: Type.Optional(
          Type.Array(RoleSchema, { description: ' A list of the default audit owners. ' }),
        ),
        kmsKey: Type.Optional(
          Type.String({
            pattern: '^arn:.*:kms:.*|DEFAULT',
            minLength: 7,
            maxLength: 2048,
            description: ' The KMS key details. ',
          }),
        ),
        evidenceFinderEnabled: Type.Optional(
          Type.Boolean({
            description:
              '<p>Specifies whether the evidence finder feature is enabled. Change this attribute to enable or disable evidence finder.</p> <important> <p>When you use this attribute to disable evidence finder, Audit Manager deletes the event data store that’s used to query your evidence data. As a result, you can’t re-enable evidence finder and use the feature again. Your only alternative is to <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeregisterAccount.html">deregister</a> and then <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_RegisterAccount.html">re-register</a> Audit Manager. </p> </important>',
          }),
        ),
        deregistrationPolicy: Type.Optional(
          Type.Object(
            {
              deleteResources: Type.Optional(
                Type.Intersect([
                  DeleteResourcesSchema,
                  Type.Any({
                    description:
                      '<p>Specifies which Audit Manager data will be deleted when you deregister Audit Manager.</p> <ul> <li> <p>If you set the value to <code>ALL</code>, all of your data is deleted within seven days of deregistration.</p> </li> <li> <p>If you set the value to <code>DEFAULT</code>, none of your data is deleted at the time of deregistration. However, keep in mind that the Audit Manager data retention policy still applies. As a result, any evidence data will be deleted two years after its creation date. Your other Audit Manager resources will continue to exist indefinitely.</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            {
              description:
                '<p>The deregistration policy for the data that\'s stored in Audit Manager. You can use this attribute to determine how your data is handled when you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeregisterAccount.html">deregister Audit Manager</a>.</p> <p>By default, Audit Manager retains evidence data for two years from the time of its creation. Other Audit Manager resources (including assessments, custom controls, and custom frameworks) remain in Audit Manager indefinitely, and are available if you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_RegisterAccount.html">re-register Audit Manager</a> in the future. For more information about data retention, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/data-protection.html">Data Protection</a> in the <i>Audit Manager User Guide</i>.</p> <important> <p>If you choose to delete all data, this action permanently deletes all evidence data in your account within seven days. It also deletes all of the Audit Manager resources that you created, including assessments, custom controls, and custom frameworks. Your data will not be available if you re-register Audit Manager in the future.</p> </important>',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
