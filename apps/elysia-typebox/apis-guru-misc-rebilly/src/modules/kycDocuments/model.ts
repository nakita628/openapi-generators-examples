import { t, type UnwrapSchema } from 'elysia'
import {
  AddressMatchesSchema,
  IdentityMatchesSchema,
  KycDocument2Schema,
} from '../../components/schemas'

export const KycDocumentsModel = {
  GetKycDocumentCollectionQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 1000 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
  }),
  GetKycDocumentCollectionHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetKycDocumentCollectionResponse200: t.Array(KycDocument2Schema),
  PostKycDocumentHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetKycDocumentParams: t.Object({ id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
  GetKycDocumentHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  PutKycDocumentParams: t.Object({ id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
  PutKycDocumentHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  PostKycDocumentAcceptanceParams: t.Object({
    id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
  }),
  PostKycDocumentAcceptanceHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  PostKycDocumentMatchesParams: t.Object({
    id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
  }),
  PostKycDocumentMatchesHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  PostKycDocumentMatchesBody: t.Union([IdentityMatchesSchema, AddressMatchesSchema]),
  PostKycDocumentRejectionParams: t.Object({
    id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
  }),
  PostKycDocumentRejectionHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  PostKycDocumentReviewParams: t.Object({
    id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
  }),
  PostKycDocumentReviewHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
} as const

export type KycDocumentsModel = {
  [k in keyof typeof KycDocumentsModel]: UnwrapSchema<(typeof KycDocumentsModel)[k]>
}
