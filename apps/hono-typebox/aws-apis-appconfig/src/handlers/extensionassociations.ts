import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TagValueSchema, StringWithLengthBetween1And2048Schema } from '../components'

export const extensionassociationsHandler = new Hono()
  .get(
    '/extensionassociations',
    tbValidator(
      'query',
      Type.Object({
        resource_identifier: Type.Optional(
          Type.String({
            pattern:
              'arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1})?:(\\d{12})?:[a-zA-Z0-9-_/:.]+',
            minLength: 20,
            maxLength: 2048,
          }),
        ),
        extension_identifier: Type.Optional(Type.String({ minLength: 1, maxLength: 2048 })),
        extension_version_number: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next_token: Type.Optional(Type.String({ minLength: 1, maxLength: 2048 })),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
  .post(
    '/extensionassociations',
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
        ExtensionIdentifier: Type.String({
          minLength: 1,
          maxLength: 2048,
          description: 'The name, the ID, or the Amazon Resource Name (ARN) of the extension.',
        }),
        ExtensionVersionNumber: Type.Optional(
          Type.Integer({
            description:
              'The version number of the extension. If not specified, AppConfig uses the maximum version of the extension.',
          }),
        ),
        ResourceIdentifier: Type.String({
          minLength: 1,
          maxLength: 2048,
          description: 'The ARN of an application, configuration profile, or environment.',
        }),
        Parameters: Type.Optional(
          Type.Record(Type.String(), StringWithLengthBetween1And2048Schema, {
            minProperties: 0,
            maxProperties: 5,
            description:
              'The parameter names and values defined in the extensions. Extension parameters marked <code>Required</code> must be entered for this field.',
          }),
        ),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 0,
            maxProperties: 50,
            description:
              'Adds one or more tags for the specified extension association. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extensionassociations/:ExtensionAssociationId',
    tbValidator(
      'param',
      Type.Object({ ExtensionAssociationId: Type.String({ pattern: '[a-z0-9]{4,7}' }) }),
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
  .delete(
    '/extensionassociations/:ExtensionAssociationId',
    tbValidator(
      'param',
      Type.Object({ ExtensionAssociationId: Type.String({ pattern: '[a-z0-9]{4,7}' }) }),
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
  .patch(
    '/extensionassociations/:ExtensionAssociationId',
    tbValidator(
      'param',
      Type.Object({ ExtensionAssociationId: Type.String({ pattern: '[a-z0-9]{4,7}' }) }),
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
    tbValidator(
      'json',
      Type.Object({
        Parameters: Type.Optional(
          Type.Record(Type.String(), StringWithLengthBetween1And2048Schema, {
            minProperties: 0,
            maxProperties: 5,
            description: 'The parameter names and values defined in the extension.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
