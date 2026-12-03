import { t, type UnwrapSchema } from 'elysia'
import { ActionListSchema, ParameterSchema, TagValueSchema } from '../../components/schemas'

export const ExtensionsModel = {
  ListExtensionsQuery: t.Object({
    max_results: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    next_token: t.Optional(t.String({ minLength: 1, maxLength: 2048 })),
    name: t.Optional(t.String({ minLength: 1, maxLength: 64 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListExtensionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateExtensionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'latest-version-number': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  CreateExtensionBody: t.Object({
    Name: t.String({
      minLength: 1,
      maxLength: 64,
      description:
        'A name for the extension. Each extension name in your account must be unique. Extension versions use the same name.',
    }),
    Description: t.Optional(
      t.String({ minLength: 0, maxLength: 1024, description: 'Information about the extension.' }),
    ),
    Actions: t.Record(t.String(), ActionListSchema, {
      minProperties: 1,
      maxProperties: 5,
      description: 'The actions defined in the extension.',
    }),
    Parameters: t.Optional(
      t.Record(t.String(), ParameterSchema, {
        minProperties: 1,
        maxProperties: 5,
        description:
          'The parameters accepted by the extension. You specify parameter values when you associate the extension to an AppConfig resource by using the <code>CreateExtensionAssociation</code> API action. For Lambda extension actions, these parameters are included in the Lambda request object.',
      }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description:
          'Adds one or more tags for the specified extension. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
      }),
    ),
  }),
  GetExtensionParams: t.Object({
    ExtensionIdentifier: t.String({ minLength: 1, maxLength: 2048 }),
  }),
  GetExtensionQuery: t.Object({
    version_number: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetExtensionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteExtensionParams: t.Object({
    ExtensionIdentifier: t.String({ minLength: 1, maxLength: 2048 }),
  }),
  DeleteExtensionQuery: t.Object({ version: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  DeleteExtensionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateExtensionParams: t.Object({
    ExtensionIdentifier: t.String({ minLength: 1, maxLength: 2048 }),
  }),
  UpdateExtensionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateExtensionBody: t.Object({
    Description: t.Optional(
      t.String({ minLength: 0, maxLength: 1024, description: 'Information about the extension.' }),
    ),
    Actions: t.Optional(
      t.Record(t.String(), ActionListSchema, {
        minProperties: 1,
        maxProperties: 5,
        description: 'The actions defined in the extension.',
      }),
    ),
    Parameters: t.Optional(
      t.Record(t.String(), ParameterSchema, {
        minProperties: 1,
        maxProperties: 5,
        description: 'One or more parameters for the actions called by the extension.',
      }),
    ),
    VersionNumber: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The extension version number.' }),
    ),
  }),
} as const

export type ExtensionsModel = {
  [k in keyof typeof ExtensionsModel]: UnwrapSchema<(typeof ExtensionsModel)[k]>
}
