import { t, type UnwrapSchema } from 'elysia'
import { StringWithLengthBetween1And2048Schema, TagValueSchema } from '../../components/schemas'

export const ExtensionassociationsModel = {
  ListExtensionAssociationsQuery: t.Object({
    resource_identifier: t.Optional(
      t.String({
        pattern:
          'arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1})?:(\\d{12})?:[a-zA-Z0-9-_/:.]+',
        minLength: 20,
        maxLength: 2048,
      }),
    ),
    extension_identifier: t.Optional(t.String({ minLength: 1, maxLength: 2048 })),
    extension_version_number: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    max_results: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    next_token: t.Optional(t.String({ minLength: 1, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListExtensionAssociationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateExtensionAssociationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateExtensionAssociationBody: t.Object({
    ExtensionIdentifier: t.String({
      minLength: 1,
      maxLength: 2048,
      description: 'The name, the ID, or the Amazon Resource Name (ARN) of the extension.',
    }),
    ExtensionVersionNumber: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The version number of the extension. If not specified, AppConfig uses the maximum version of the extension.',
      }),
    ),
    ResourceIdentifier: t.String({
      minLength: 1,
      maxLength: 2048,
      description: 'The ARN of an application, configuration profile, or environment.',
    }),
    Parameters: t.Optional(
      t.Record(t.String(), StringWithLengthBetween1And2048Schema, {
        minProperties: 0,
        maxProperties: 5,
        description:
          'The parameter names and values defined in the extensions. Extension parameters marked <code>Required</code> must be entered for this field.',
      }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description:
          'Adds one or more tags for the specified extension association. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
      }),
    ),
  }),
  GetExtensionAssociationParams: t.Object({
    ExtensionAssociationId: t.String({ pattern: '[a-z0-9]{4,7}' }),
  }),
  GetExtensionAssociationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteExtensionAssociationParams: t.Object({
    ExtensionAssociationId: t.String({ pattern: '[a-z0-9]{4,7}' }),
  }),
  DeleteExtensionAssociationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateExtensionAssociationParams: t.Object({
    ExtensionAssociationId: t.String({ pattern: '[a-z0-9]{4,7}' }),
  }),
  UpdateExtensionAssociationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateExtensionAssociationBody: t.Object({
    Parameters: t.Optional(
      t.Record(t.String(), StringWithLengthBetween1And2048Schema, {
        minProperties: 0,
        maxProperties: 5,
        description: 'The parameter names and values defined in the extension.',
      }),
    ),
  }),
} as const

export type ExtensionassociationsModel = {
  [k in keyof typeof ExtensionassociationsModel]: UnwrapSchema<
    (typeof ExtensionassociationsModel)[k]
  >
}
