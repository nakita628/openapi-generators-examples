import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        attribute: z.enum([
          'ALL',
          'IS_AWS_ORG_ENABLED',
          'SNS_TOPIC',
          'DEFAULT_ASSESSMENT_REPORTS_DESTINATION',
          'DEFAULT_PROCESS_OWNERS',
          'EVIDENCE_FINDER_ENABLEMENT',
          'DEREGISTRATION_POLICY',
        ]),
      }),
    ),
    validator(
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
    validator(
      'json',
      z.object({
        snsTopic: z
          .string()
          .regex(/^arn:.*:sns:.*|NONE/)
          .min(4)
          .max(2048)
          .meta({
            description:
              ' The Amazon Simple Notification Service (Amazon SNS) topic that Audit Manager sends notifications to. ',
          })
          .exactOptional(),
        defaultAssessmentReportsDestination: z
          .object({
            destinationType: z
              .intersection(
                AssessmentReportDestinationTypeSchema,
                z.any().meta({ description: ' The destination type, such as Amazon S3. ' }),
              )
              .exactOptional(),
            destination: z
              .intersection(
                S3UrlSchema,
                z.any().meta({ description: ' The destination of the assessment report. ' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              ' The location where Audit Manager saves assessment reports for the given assessment. ',
          })
          .exactOptional(),
        defaultProcessOwners: z
          .array(RoleSchema)
          .meta({ description: ' A list of the default audit owners. ' })
          .exactOptional(),
        kmsKey: z
          .string()
          .regex(/^arn:.*:kms:.*|DEFAULT/)
          .min(7)
          .max(2048)
          .meta({ description: ' The KMS key details. ' })
          .exactOptional(),
        evidenceFinderEnabled: z
          .boolean()
          .meta({
            description:
              '<p>Specifies whether the evidence finder feature is enabled. Change this attribute to enable or disable evidence finder.</p> <important> <p>When you use this attribute to disable evidence finder, Audit Manager deletes the event data store that’s used to query your evidence data. As a result, you can’t re-enable evidence finder and use the feature again. Your only alternative is to <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeregisterAccount.html">deregister</a> and then <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_RegisterAccount.html">re-register</a> Audit Manager. </p> </important>',
          })
          .exactOptional(),
        deregistrationPolicy: z
          .object({
            deleteResources: z
              .intersection(
                DeleteResourcesSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Specifies which Audit Manager data will be deleted when you deregister Audit Manager.</p> <ul> <li> <p>If you set the value to <code>ALL</code>, all of your data is deleted within seven days of deregistration.</p> </li> <li> <p>If you set the value to <code>DEFAULT</code>, none of your data is deleted at the time of deregistration. However, keep in mind that the Audit Manager data retention policy still applies. As a result, any evidence data will be deleted two years after its creation date. Your other Audit Manager resources will continue to exist indefinitely.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>The deregistration policy for the data that\'s stored in Audit Manager. You can use this attribute to determine how your data is handled when you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_DeregisterAccount.html">deregister Audit Manager</a>.</p> <p>By default, Audit Manager retains evidence data for two years from the time of its creation. Other Audit Manager resources (including assessments, custom controls, and custom frameworks) remain in Audit Manager indefinitely, and are available if you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_RegisterAccount.html">re-register Audit Manager</a> in the future. For more information about data retention, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/data-protection.html">Data Protection</a> in the <i>Audit Manager User Guide</i>.</p> <important> <p>If you choose to delete all data, this action permanently deletes all evidence data in your account within seven days. It also deletes all of the Audit Manager resources that you created, including assessments, custom controls, and custom frameworks. Your data will not be available if you re-register Audit Manager in the future.</p> </important>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
