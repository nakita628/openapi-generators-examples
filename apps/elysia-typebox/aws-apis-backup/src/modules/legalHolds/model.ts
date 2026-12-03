import { t, type UnwrapSchema } from 'elysia'
import {
  DateRangeSchema,
  ResourceIdentifiersSchema,
  TagValueSchema,
  VaultNamesSchema,
} from '../../components/schemas'

export const LegalHoldsModel = {
  ListLegalHoldsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListLegalHoldsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateLegalHoldHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateLegalHoldBody: t.Object({
    Title: t.String({ description: 'This is the string title of the legal hold.' }),
    Description: t.String({ description: 'This is the string description of the legal hold.' }),
    IdempotencyToken: t.Optional(
      t.String({
        description:
          'This is a user-chosen string used to distinguish between otherwise identical calls. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
      }),
    ),
    RecoveryPointSelection: t.Optional(
      t.Object(
        {
          VaultNames: t.Optional(t.Intersect([VaultNamesSchema, t.Unknown()])),
          ResourceIdentifiers: t.Optional(t.Intersect([ResourceIdentifiersSchema, t.Unknown()])),
          DateRange: t.Optional(DateRangeSchema),
        },
        {
          description:
            'This specifies criteria to assign a set of resources, such as resource types or backup vaults.',
        },
      ),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        description:
          'Optional tags to include. A tag is a key-value pair you can use to manage, filter, and search for your resources. Allowed characters include UTF-8 letters, numbers, spaces, and the following characters: + - = . _ : /. ',
      }),
    ),
  }),
  GetLegalHoldParams: t.Object({ legalHoldId: t.String() }),
  GetLegalHoldHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListRecoveryPointsByLegalHoldParams: t.Object({ legalHoldId: t.String() }),
  ListRecoveryPointsByLegalHoldQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListRecoveryPointsByLegalHoldHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type LegalHoldsModel = {
  [k in keyof typeof LegalHoldsModel]: UnwrapSchema<(typeof LegalHoldsModel)[k]>
}
