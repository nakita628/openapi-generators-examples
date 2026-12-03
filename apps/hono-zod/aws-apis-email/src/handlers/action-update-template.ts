import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TemplateNameSchema,
  SubjectPartSchema,
  TextPartSchema,
  HtmlPartSchema,
} from '../components'

export const actionUpdateTemplateHandler = new Hono()
  .get(
    '/#Action=UpdateTemplate',
    sValidator(
      'query',
      z.object({
        Template: z
          .object({
            TemplateName: z.intersection(
              TemplateNameSchema,
              z
                .any()
                .meta({
                  description:
                    'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
                }),
            ),
            SubjectPart: z
              .intersection(
                SubjectPartSchema,
                z.any().meta({ description: 'The subject line of the email.' }),
              )
              .exactOptional(),
            TextPart: z
              .intersection(
                TextPartSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The email body that will be visible to recipients whose email clients do not display HTML.',
                  }),
              )
              .exactOptional(),
            HtmlPart: z
              .intersection(
                HtmlPartSchema,
                z.any().meta({ description: 'The HTML body of the email.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
          }),
        Action: z.literal('UpdateTemplate'),
        Version: z.literal('2010-12-01'),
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
    '/#Action=UpdateTemplate',
    sValidator(
      'query',
      z.object({ Action: z.literal('UpdateTemplate'), Version: z.literal('2010-12-01') }),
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
