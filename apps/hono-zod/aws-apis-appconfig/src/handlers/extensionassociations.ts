import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagValueSchema, StringWithLengthBetween1And2048Schema } from '../components'

export const extensionassociationsHandler = new Hono()
  .get(
    '/extensionassociations',
    sValidator(
      'query',
      z.object({
        resource_identifier: z
          .string()
          .regex(
            /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
          )
          .min(20)
          .max(2048)
          .exactOptional(),
        extension_identifier: z.string().min(1).max(2048).exactOptional(),
        extension_version_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
        next_token: z.string().min(1).max(2048).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
    '/extensionassociations',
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
        ExtensionIdentifier: z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description: 'The name, the ID, or the Amazon Resource Name (ARN) of the extension.',
          }),
        ExtensionVersionNumber: z
          .int()
          .meta({
            description:
              'The version number of the extension. If not specified, AppConfig uses the maximum version of the extension.',
          })
          .exactOptional(),
        ResourceIdentifier: z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description: 'The ARN of an application, configuration profile, or environment.',
          }),
        Parameters: z
          .record(z.string(), StringWithLengthBetween1And2048Schema)
          .meta({
            description:
              'The parameter names and values defined in the extensions. Extension parameters marked <code>Required</code> must be entered for this field.',
          })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'Adds one or more tags for the specified extension association. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extensionassociations/:ExtensionAssociationId',
    sValidator('param', z.object({ ExtensionAssociationId: z.string().regex(/[a-z0-9]{4,7}/) })),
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
    '/extensionassociations/:ExtensionAssociationId',
    sValidator('param', z.object({ ExtensionAssociationId: z.string().regex(/[a-z0-9]{4,7}/) })),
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
    '/extensionassociations/:ExtensionAssociationId',
    sValidator('param', z.object({ ExtensionAssociationId: z.string().regex(/[a-z0-9]{4,7}/) })),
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
        Parameters: z
          .record(z.string(), StringWithLengthBetween1And2048Schema)
          .meta({ description: 'The parameter names and values defined in the extension.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
