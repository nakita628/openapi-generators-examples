import { t, type UnwrapSchema } from 'elysia'
import {
  ErrorSchema,
  InstallationListingSchema,
  InstallationServerPublicKeyListingSchema,
} from '../../components/schemas'

export const InstallationModel = {
  List_all_InstallationHeaders: t.Object({
    'cache-control': t.Optional(t.String()),
    'user-agent': t.String(),
    'x-bunq-language': t.Optional(t.String()),
    'x-bunq-region': t.Optional(t.String()),
    'x-bunq-client-request-id': t.Optional(t.String()),
    'x-bunq-geolocation': t.Optional(t.String()),
    'x-bunq-client-authentication': t.String(),
  }),
  List_all_InstallationResponse200: t.Array(InstallationListingSchema),
  List_all_InstallationResponse400: t.Object({ Error: t.Optional(ErrorSchema) }),
  CREATE_InstallationHeaders: t.Object({
    'cache-control': t.Optional(t.String()),
    'user-agent': t.String(),
    'x-bunq-language': t.Optional(t.String()),
    'x-bunq-region': t.Optional(t.String()),
    'x-bunq-client-request-id': t.Optional(t.String()),
    'x-bunq-geolocation': t.Optional(t.String()),
    'x-bunq-client-authentication': t.String(),
  }),
  CREATE_InstallationResponse400: t.Object({ Error: t.Optional(ErrorSchema) }),
  List_all_ServerPublicKey_for_InstallationParams: t.Object({
    installationID: t.Integer({ maximum: 9007199254740991 }),
  }),
  List_all_ServerPublicKey_for_InstallationHeaders: t.Object({
    'cache-control': t.Optional(t.String()),
    'user-agent': t.String(),
    'x-bunq-language': t.Optional(t.String()),
    'x-bunq-region': t.Optional(t.String()),
    'x-bunq-client-request-id': t.Optional(t.String()),
    'x-bunq-geolocation': t.Optional(t.String()),
    'x-bunq-client-authentication': t.String(),
  }),
  List_all_ServerPublicKey_for_InstallationResponse200: t.Array(
    InstallationServerPublicKeyListingSchema,
  ),
  List_all_ServerPublicKey_for_InstallationResponse400: t.Object({
    Error: t.Optional(ErrorSchema),
  }),
  READ_InstallationParams: t.Object({ installationID: t.Integer({ maximum: 9007199254740991 }) }),
  READ_InstallationHeaders: t.Object({
    'cache-control': t.Optional(t.String()),
    'user-agent': t.String(),
    'x-bunq-language': t.Optional(t.String()),
    'x-bunq-region': t.Optional(t.String()),
    'x-bunq-client-request-id': t.Optional(t.String()),
    'x-bunq-geolocation': t.Optional(t.String()),
    'x-bunq-client-authentication': t.String(),
  }),
  READ_InstallationResponse400: t.Object({ Error: t.Optional(ErrorSchema) }),
} as const

export type InstallationModel = {
  [k in keyof typeof InstallationModel]: UnwrapSchema<(typeof InstallationModel)[k]>
}
