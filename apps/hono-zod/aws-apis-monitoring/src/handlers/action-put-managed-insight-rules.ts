import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagSchema, AmazonResourceNameSchema, TemplateNameSchema } from '../components'

export const actionPutManagedInsightRulesHandler = new Hono()
  .get(
    '/#Action=PutManagedInsightRules',
    sValidator(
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
    '/#Action=PutManagedInsightRules',
    sValidator(
      'query',
      z.object({ Action: z.literal('PutManagedInsightRules'), Version: z.literal('2010-08-01') }),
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
