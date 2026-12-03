import { t, type UnwrapSchema } from 'elysia'
import {
  ErrorSchema,
  MobileOperatorNetworksPreferencesRequestSchema,
  SIMCardNetworkPreferenceWithOTAUpdatesSchema,
  SimpleSIMCardSchema,
} from '../../components/schemas'

export const ActionsModel = {
  CreateBulkTelephonyCredentialResponse201: t.Object(
    {
      data: t.Optional(
        t.Object({
          credentials: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 0,
              description: 'Amount of credentials affected',
            }),
          ),
        }),
      ),
    },
    { title: 'Bulk Credential Response' },
  ),
  DeleteBulkTelephonyCredentialQuery: t.Object({ 'filter[tag]': t.String() }),
  DeleteBulkTelephonyCredentialResponse201: t.Object(
    {
      data: t.Optional(
        t.Object({
          credentials: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 0,
              description: 'Amount of credentials affected',
            }),
          ),
        }),
      ),
    },
    { title: 'Bulk Credential Response' },
  ),
  UpdateBulkTelephonyCredentialQuery: t.Object({ 'filter[tag]': t.String() }),
  UpdateBulkTelephonyCredentialResponse201: t.Object(
    {
      data: t.Optional(
        t.Object({
          credentials: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 0,
              description: 'Amount of credentials affected',
            }),
          ),
        }),
      ),
    },
    { title: 'Bulk Credential Response' },
  ),
  BulkSIMCardNetworkPreferencesBody: t.Object({
    mobile_operator_networks_preferences: t.Optional(
      MobileOperatorNetworksPreferencesRequestSchema,
    ),
    sim_card_ids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        example: ['6b14e151-8493-4fa1-8664-1cc4e6d14158', '6b14e151-8493-4fa1-8664-1cc4e6d14158'],
      }),
    ),
  }),
  BulkSIMCardNetworkPreferencesResponse202: t.Object({
    data: t.Optional(
      t.Array(SIMCardNetworkPreferenceWithOTAUpdatesSchema, {
        description: 'Multi requested SIM cards network preferences.',
      }),
    ),
    errors: t.Optional(t.Array(ErrorSchema)),
  }),
  SimCardRegisterResponse202: t.Object({
    data: t.Optional(
      t.Array(SimpleSIMCardSchema, { description: 'Successfully registered SIM cards.' }),
    ),
    errors: t.Optional(t.Array(ErrorSchema)),
  }),
  BulkCredentialActionParams: t.Object({
    action: t.UnionEnum(['activate', 'deactivate'], { default: undefined }),
  }),
  BulkCredentialActionQuery: t.Object({ 'filter[tag]': t.String() }),
  BulkCredentialActionResponse200: t.Object(
    {
      data: t.Optional(
        t.Object({
          credentials: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 0,
              description: 'Amount of credentials affected',
            }),
          ),
        }),
      ),
    },
    { title: 'Bulk Credential Response' },
  ),
} as const

export type ActionsModel = {
  [k in keyof typeof ActionsModel]: UnwrapSchema<(typeof ActionsModel)[k]>
}
