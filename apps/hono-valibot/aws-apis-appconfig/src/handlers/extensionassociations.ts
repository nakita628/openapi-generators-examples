import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagValueSchema, StringWithLengthBetween1And2048Schema } from '../components'

export const extensionassociationsHandler = new Hono()
  .get(
    '/extensionassociations',
    sValidator(
      'query',
      v.partial(
        v.object({
          resource_identifier: v.pipe(
            v.string(),
            v.regex(
              /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
            ),
            v.minCodePoints(20),
            v.maxCodePoints(2048),
          ),
          extension_identifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          extension_version_number: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          max_results: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
          next_token: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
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
    '/extensionassociations',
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
    sValidator(
      'json',
      v.object({
        ExtensionIdentifier: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description('The name, the ID, or the Amazon Resource Name (ARN) of the extension.'),
        ),
        ExtensionVersionNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The version number of the extension. If not specified, AppConfig uses the maximum version of the extension.',
            ),
          ),
        ),
        ResourceIdentifier: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description('The ARN of an application, configuration profile, or environment.'),
        ),
        Parameters: v.optional(
          v.pipe(
            v.record(v.string(), StringWithLengthBetween1And2048Schema),
            v.description(
              'The parameter names and values defined in the extensions. Extension parameters marked <code>Required</code> must be entered for this field.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'Adds one or more tags for the specified extension association. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extensionassociations/:ExtensionAssociationId',
    sValidator(
      'param',
      v.object({ ExtensionAssociationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) }),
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
  .delete(
    '/extensionassociations/:ExtensionAssociationId',
    sValidator(
      'param',
      v.object({ ExtensionAssociationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) }),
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
  .patch(
    '/extensionassociations/:ExtensionAssociationId',
    sValidator(
      'param',
      v.object({ ExtensionAssociationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) }),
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
    sValidator(
      'json',
      v.partial(
        v.object({
          Parameters: v.pipe(
            v.record(v.string(), StringWithLengthBetween1And2048Schema),
            v.description('The parameter names and values defined in the extension.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
