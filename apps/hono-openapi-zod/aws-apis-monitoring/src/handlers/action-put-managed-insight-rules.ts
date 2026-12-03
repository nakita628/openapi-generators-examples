import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterValueExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  TagSchema,
  PutManagedInsightRulesOutputSchema,
  AmazonResourceNameSchema,
  TemplateNameSchema,
} from '../components'

export const actionPutManagedInsightRulesHandler = new Hono()
  .get(
    '/#Action=PutManagedInsightRules',
    describeRoute({
      operationId: 'GET_PutManagedInsightRules',
      description:
        ' Creates a managed Contributor Insights rule for a specified Amazon Web Services resource. When you enable a managed rule, you create a Contributor Insights rule that collects data from Amazon Web Services services. You cannot edit these rules with <code>PutInsightRule</code>. The rules can be enabled, disabled, and deleted using <code>EnableInsightRules</code>, <code>DisableInsightRules</code>, and <code>DeleteInsightRules</code>. If a previously created managed rule is currently disabled, a subsequent call to this API will re-enable it. Use <code>ListManagedInsightRules</code> to describe all available rules. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(PutManagedInsightRulesOutputSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '481': {
          description: 'MissingRequiredParameterException',
          content: { 'text/xml': { schema: resolver(MissingRequiredParameterExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ManagedRules: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .object({
                TemplateName: z.intersection(
                  TemplateNameSchema,
                  z
                    .any()
                    .meta({
                      description:
                        ' The template name for the managed Contributor Insights rule, as returned by <code>ListManagedInsightRules</code>. ',
                    }),
                ),
                ResourceARN: z.intersection(
                  AmazonResourceNameSchema,
                  z
                    .any()
                    .meta({
                      description:
                        ' The ARN of an Amazon Web Services resource that has managed Contributor Insights rules. ',
                    }),
                ),
                Tags: z
                  .intersection(
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(TagSchema),
                    ),
                    z
                      .any()
                      .meta({
                        description:
                          ' A list of key-value pairs that you can associate with a managed Contributor Insights rule. You can associate as many as 50 tags with a rule. Tags can help you organize and categorize your resources. You also can use them to scope user permissions by granting a user permission to access or change only the resources that have certain tag values. To associate tags with a rule, you must have the <code>cloudwatch:TagResource</code> permission in addition to the <code>cloudwatch:PutInsightRule</code> permission. If you are using this operation to update an existing Contributor Insights rule, any tags that you specify in this parameter are ignored. To change the tags of an existing rule, use <code>TagResource</code>. ',
                      }),
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  " Contains the information that's required to enable a managed Contributor Insights rule for an Amazon Web Services resource. ",
              }),
          ),
        ),
        Action: z.literal('PutManagedInsightRules'),
        Version: z.literal('2010-08-01'),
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
  .post(
    '/#Action=PutManagedInsightRules',
    describeRoute({
      operationId: 'POST_PutManagedInsightRules',
      description:
        ' Creates a managed Contributor Insights rule for a specified Amazon Web Services resource. When you enable a managed rule, you create a Contributor Insights rule that collects data from Amazon Web Services services. You cannot edit these rules with <code>PutInsightRule</code>. The rules can be enabled, disabled, and deleted using <code>EnableInsightRules</code>, <code>DisableInsightRules</code>, and <code>DeleteInsightRules</code>. If a previously created managed rule is currently disabled, a subsequent call to this API will re-enable it. Use <code>ListManagedInsightRules</code> to describe all available rules. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(PutManagedInsightRulesOutputSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '481': {
          description: 'MissingRequiredParameterException',
          content: { 'text/xml': { schema: resolver(MissingRequiredParameterExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('PutManagedInsightRules'), Version: z.literal('2010-08-01') }),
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
