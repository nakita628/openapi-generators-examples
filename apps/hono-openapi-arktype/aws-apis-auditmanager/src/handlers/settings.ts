import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  AssessmentReportDestinationTypeSchema,
  S3UrlSchema,
  RoleSchema,
  GetSettingsResponseSchema,
  UpdateSettingsResponseSchema,
  DeleteResourcesSchema,
} from '../components'

export const settingsHandler = new Hono()
  .get(
    '/settings/:attribute',
    describeRoute({
      operationId: 'GetSettings',
      description: ' Returns the settings for the specified Amazon Web Services account. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetSettingsResponseSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        attribute:
          "'ALL' | 'IS_AWS_ORG_ENABLED' | 'SNS_TOPIC' | 'DEFAULT_ASSESSMENT_REPORTS_DESTINATION' | 'DEFAULT_PROCESS_OWNERS' | 'EVIDENCE_FINDER_ENABLEMENT' | 'DEREGISTRATION_POLICY'",
      }),
    ),
    validator(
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
    '/settings',
    describeRoute({
      operationId: 'UpdateSettings',
      description: ' Updates Audit Manager settings for the current account. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateSettingsResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
      'json',
      type({
        'snsTopic?': type('string')
          .and(/^arn:.*:sns:.*|NONE/)
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            ' The Amazon Simple Notification Service (Amazon SNS) topic that Audit Manager sends notifications to. ',
          ),
        'defaultAssessmentReportsDestination?': type({
          'destinationType?': type(AssessmentReportDestinationTypeSchema).and(
            type('unknown').describe(' The destination type, such as Amazon S3. '),
          ),
          'destination?': type(S3UrlSchema).and(
            type('unknown').describe(' The destination of the assessment report. '),
          ),
        }).describe(
          ' The location where Audit Manager saves assessment reports for the given assessment. ',
        ),
        'defaultProcessOwners?': type(RoleSchema)
          .array()
          .describe(' A list of the default audit owners. '),
        'kmsKey?': type('string')
          .and(/^arn:.*:kms:.*|DEFAULT/)
          .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(' The KMS key details. '),
        'evidenceFinderEnabled?': type('boolean').describe(
          '<p>Specifies whether the evidence finder feature is enabled. Change this attribute to enable or disable evidence finder.</p> <important> <p>When you use this attribute to disable evidence finder, Audit Manager deletes the event data store that’s used to query your evidence data. As a result, you can’t re-enable evidence finder and use the feature again. Your only alternative is to <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeregisterAccount.html">deregister</a> and then <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_RegisterAccount.html">re-register</a> Audit Manager. </p> </important>',
        ),
        'deregistrationPolicy?': type({
          'deleteResources?': type(DeleteResourcesSchema).and(
            type('unknown').describe(
              '<p>Specifies which Audit Manager data will be deleted when you deregister Audit Manager.</p> <ul> <li> <p>If you set the value to <code>ALL</code>, all of your data is deleted within seven days of deregistration.</p> </li> <li> <p>If you set the value to <code>DEFAULT</code>, none of your data is deleted at the time of deregistration. However, keep in mind that the Audit Manager data retention policy still applies. As a result, any evidence data will be deleted two years after its creation date. Your other Audit Manager resources will continue to exist indefinitely.</p> </li> </ul>',
            ),
          ),
        }).describe(
          '<p>The deregistration policy for the data that\'s stored in Audit Manager. You can use this attribute to determine how your data is handled when you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeregisterAccount.html">deregister Audit Manager</a>.</p> <p>By default, Audit Manager retains evidence data for two years from the time of its creation. Other Audit Manager resources (including assessments, custom controls, and custom frameworks) remain in Audit Manager indefinitely, and are available if you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_RegisterAccount.html">re-register Audit Manager</a> in the future. For more information about data retention, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/data-protection.html">Data Protection</a> in the <i>Audit Manager User Guide</i>.</p> <important> <p>If you choose to delete all data, this action permanently deletes all evidence data in your account within seven days. It also deletes all of the Audit Manager resources that you created, including assessments, custom controls, and custom frameworks. Your data will not be available if you re-register Audit Manager in the future.</p> </important>',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
