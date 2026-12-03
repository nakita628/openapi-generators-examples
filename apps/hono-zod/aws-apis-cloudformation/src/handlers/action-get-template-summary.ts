import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionGetTemplateSummaryHandler = new Hono()
  .get(
    '/#Action=GetTemplateSummary',
    sValidator(
      'query',
      z.object({
        TemplateBody: z.string().min(1).exactOptional(),
        TemplateURL: z.string().min(1).max(1024).exactOptional(),
        StackName: z
          .string()
          .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
          .min(1)
          .exactOptional(),
        StackSetName: z
          .string()
          .regex(
            /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
          )
          .exactOptional(),
        CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
        TemplateSummaryConfig: z
          .object({
            TreatUnrecognizedResourceTypesAsWarnings: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'If set to <code>True</code>, any unrecognized resource types generate warnings and not an error. Any unrecognized resource types are returned in the <code>Warnings</code> output parameter.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Options for the <code>GetTemplateSummary</code> API action.' })
          .exactOptional(),
        Action: z.literal('GetTemplateSummary'),
        Version: z.literal('2010-05-15'),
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
    '/#Action=GetTemplateSummary',
    sValidator(
      'query',
      z.object({ Action: z.literal('GetTemplateSummary'), Version: z.literal('2010-05-15') }),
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
