import { t, type UnwrapSchema } from 'elysia'
import { EnumerationValueSchema, SlotTypeConfigurationSchema } from '../../components/schemas'

export const SlottypesModel = {
  CreateSlotTypeVersionParams: t.Object({
    name: t.String({ pattern: '^([A-Za-z]_?)+$', minLength: 1, maxLength: 100 }),
  }),
  CreateSlotTypeVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSlotTypeVersionBody: t.Object({
    checksum: t.Optional(
      t.String({
        description:
          "Checksum for the <code>$LATEST</code> version of the slot type that you want to publish. If you specify a checksum and the <code>$LATEST</code> version of the slot type has a different checksum, Amazon Lex returns a <code>PreconditionFailedException</code> exception and doesn't publish the new version. If you don't specify a checksum, Amazon Lex publishes the <code>$LATEST</code> version.",
      }),
    ),
  }),
  DeleteSlotTypeParams: t.Object({
    name: t.String({ pattern: '^([A-Za-z]_?)+$', minLength: 1, maxLength: 100 }),
  }),
  DeleteSlotTypeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteSlotTypeVersionParams: t.Object({
    name: t.String({ pattern: '^([A-Za-z]_?)+$', minLength: 1, maxLength: 100 }),
    version: t.String({ pattern: '[0-9]+', minLength: 1, maxLength: 64 }),
  }),
  DeleteSlotTypeVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetSlotTypeParams: t.Object({
    name: t.String({ pattern: '^([A-Za-z]_?)+$', minLength: 1, maxLength: 100 }),
    version: t.String({ pattern: '\\$LATEST|[0-9]+', minLength: 1, maxLength: 64 }),
  }),
  GetSlotTypeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetSlotTypeVersionsParams: t.Object({
    name: t.String({ pattern: '^([A-Za-z]_?)+$', minLength: 1, maxLength: 100 }),
  }),
  GetSlotTypeVersionsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
  }),
  GetSlotTypeVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetSlotTypesQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    nameContains: t.Optional(
      t.String({ pattern: '^([A-Za-z]_?)+$', minLength: 1, maxLength: 100 }),
    ),
  }),
  GetSlotTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutSlotTypeParams: t.Object({
    name: t.String({ pattern: '^([A-Za-z]_?)+$', minLength: 1, maxLength: 100 }),
  }),
  PutSlotTypeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutSlotTypeBody: t.Object({
    description: t.Optional(
      t.String({ minLength: 0, maxLength: 200, description: 'A description of the slot type.' }),
    ),
    enumerationValues: t.Optional(
      t.Array(EnumerationValueSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          "<p>A list of <code>EnumerationValue</code> objects that defines the values that the slot type can take. Each value can have a list of <code>synonyms</code>, which are additional values that help train the machine learning model about the values that it resolves for a slot. </p> <p>A regular expression slot type doesn't require enumeration values. All other slot types require a list of enumeration values.</p> <p>When Amazon Lex resolves a slot value, it generates a resolution list that contains up to five possible values for the slot. If you are using a Lambda function, this resolution list is passed to the function. If you are not using a Lambda function you can choose to return the value that the user entered or the first value in the resolution list as the slot value. The <code>valueSelectionStrategy</code> field indicates the option to use. </p>",
      }),
    ),
    checksum: t.Optional(
      t.String({
        description:
          "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new slot type, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a slot type, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
      }),
    ),
    valueSelectionStrategy: t.Optional(
      t.UnionEnum(['ORIGINAL_VALUE', 'TOP_RESOLUTION'], {
        description:
          "<p>Determines the slot resolution strategy that Amazon Lex uses to return slot type values. The field can be set to one of the following values:</p> <ul> <li> <p> <code>ORIGINAL_VALUE</code> - Returns the value entered by the user, if the user value is similar to the slot value.</p> </li> <li> <p> <code>TOP_RESOLUTION</code> - If there is a resolution list for the slot, return the first value in the resolution list as the slot type value. If there is no resolution list, null is returned.</p> </li> </ul> <p>If you don't specify the <code>valueSelectionStrategy</code>, the default is <code>ORIGINAL_VALUE</code>.</p>",
        default: undefined,
      }),
    ),
    createVersion: t.Optional(
      t.Boolean({
        description:
          'When set to <code>true</code> a new numbered version of the slot type is created. This is the same as calling the <code>CreateSlotTypeVersion</code> operation. If you do not specify <code>createVersion</code>, the default is <code>false</code>.',
      }),
    ),
    parentSlotTypeSignature: t.Optional(
      t.String({
        pattern: '^((AMAZON\\.)_?|[A-Za-z]_?)+',
        minLength: 1,
        maxLength: 100,
        description:
          '<p>The built-in slot type used as the parent of the slot type. When you define a parent slot type, the new slot type has all of the same configuration as the parent.</p> <p>Only <code>AMAZON.AlphaNumeric</code> is supported.</p>',
      }),
    ),
    slotTypeConfigurations: t.Optional(
      t.Array(SlotTypeConfigurationSchema, {
        minItems: 0,
        maxItems: 10,
        description:
          'Configuration information that extends the parent built-in slot type. The configuration is added to the settings for the parent slot type.',
      }),
    ),
  }),
} as const

export type SlottypesModel = {
  [k in keyof typeof SlottypesModel]: UnwrapSchema<(typeof SlottypesModel)[k]>
}
