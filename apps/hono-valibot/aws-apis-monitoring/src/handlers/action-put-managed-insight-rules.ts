import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagSchema, AmazonResourceNameSchema, TemplateNameSchema } from '../components'

export const actionPutManagedInsightRulesHandler = new Hono()
  .get(
    '/#Action=PutManagedInsightRules',
    sValidator(
      'query',
      v.object({
        ManagedRules: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.object({
                TemplateName: v.intersect([
                  TemplateNameSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' The template name for the managed Contributor Insights rule, as returned by <code>ListManagedInsightRules</code>. ',
                    ),
                  ),
                ]),
                ResourceARN: v.intersect([
                  AmazonResourceNameSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' The ARN of an Amazon Web Services resource that has managed Contributor Insights rules. ',
                    ),
                  ),
                ]),
                Tags: v.optional(
                  v.intersect([
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(TagSchema),
                    ),
                    v.pipe(
                      v.any(),
                      v.description(
                        ' A list of key-value pairs that you can associate with a managed Contributor Insights rule. You can associate as many as 50 tags with a rule. Tags can help you organize and categorize your resources. You also can use them to scope user permissions by granting a user permission to access or change only the resources that have certain tag values. To associate tags with a rule, you must have the <code>cloudwatch:TagResource</code> permission in addition to the <code>cloudwatch:PutInsightRule</code> permission. If you are using this operation to update an existing Contributor Insights rule, any tags that you specify in this parameter are ignored. To change the tags of an existing rule, use <code>TagResource</code>. ',
                      ),
                    ),
                  ]),
                ),
              }),
              v.description(
                " Contains the information that's required to enable a managed Contributor Insights rule for an Amazon Web Services resource. ",
              ),
            ),
          ),
        ),
        Action: v.literal('PutManagedInsightRules'),
        Version: v.literal('2010-08-01'),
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
    '/#Action=PutManagedInsightRules',
    sValidator(
      'query',
      v.object({ Action: v.literal('PutManagedInsightRules'), Version: v.literal('2010-08-01') }),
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
