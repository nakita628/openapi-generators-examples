import { t, type UnwrapSchema } from 'elysia'
import {
  AuthenticationFlowRepresentationSchema,
  RequiredActionProviderRepresentationSchema,
} from '../../components/schemas'

export const AuthenticationModel = {
  getByRealmAuthenticationAuthenticatorProvidersParams: t.Object({ realm: t.String() }),
  getByRealmAuthenticationAuthenticatorProvidersResponse2XX: t.Array(t.Object({})),
  getByRealmAuthenticationClientAuthenticatorProvidersParams: t.Object({ realm: t.String() }),
  getByRealmAuthenticationClientAuthenticatorProvidersResponse2XX: t.Array(t.Object({})),
  getByRealmAuthenticationConfigDescriptionByProviderIdParams: t.Object({
    realm: t.String(),
    providerId: t.String(),
  }),
  getByRealmAuthenticationConfigByIdParams: t.Object({ realm: t.String(), id: t.String() }),
  putByRealmAuthenticationConfigByIdParams: t.Object({ realm: t.String(), id: t.String() }),
  deleteByRealmAuthenticationConfigByIdParams: t.Object({ realm: t.String(), id: t.String() }),
  postByRealmAuthenticationExecutionsParams: t.Object({ realm: t.String() }),
  getByRealmAuthenticationExecutionsByExecutionIdParams: t.Object({
    realm: t.String(),
    executionId: t.String(),
  }),
  deleteByRealmAuthenticationExecutionsByExecutionIdParams: t.Object({
    realm: t.String(),
    executionId: t.String(),
  }),
  postByRealmAuthenticationExecutionsByExecutionIdConfigParams: t.Object({
    realm: t.String(),
    executionId: t.String(),
  }),
  postByRealmAuthenticationExecutionsByExecutionIdLowerPriorityParams: t.Object({
    realm: t.String(),
    executionId: t.String(),
  }),
  postByRealmAuthenticationExecutionsByExecutionIdRaisePriorityParams: t.Object({
    realm: t.String(),
    executionId: t.String(),
  }),
  getByRealmAuthenticationFlowsParams: t.Object({ realm: t.String() }),
  getByRealmAuthenticationFlowsResponse2XX: t.Array(AuthenticationFlowRepresentationSchema),
  postByRealmAuthenticationFlowsParams: t.Object({ realm: t.String() }),
  postByRealmAuthenticationFlowsByFlowAliasCopyParams: t.Object({
    realm: t.String(),
    flowAlias: t.String(),
  }),
  postByRealmAuthenticationFlowsByFlowAliasCopyBody: t.Object({}),
  getByRealmAuthenticationFlowsByFlowAliasExecutionsParams: t.Object({
    realm: t.String(),
    flowAlias: t.String(),
  }),
  putByRealmAuthenticationFlowsByFlowAliasExecutionsParams: t.Object({
    realm: t.String(),
    flowAlias: t.String(),
  }),
  postByRealmAuthenticationFlowsByFlowAliasExecutionsExecutionParams: t.Object({
    realm: t.String(),
    flowAlias: t.String(),
  }),
  postByRealmAuthenticationFlowsByFlowAliasExecutionsExecutionBody: t.Object({}),
  postByRealmAuthenticationFlowsByFlowAliasExecutionsFlowParams: t.Object({
    realm: t.String(),
    flowAlias: t.String(),
  }),
  postByRealmAuthenticationFlowsByFlowAliasExecutionsFlowBody: t.Object({}),
  getByRealmAuthenticationFlowsByFlowAliasParams: t.Object({
    realm: t.String(),
    flowAlias: t.String(),
  }),
  putByRealmAuthenticationFlowsByFlowAliasParams: t.Object({
    realm: t.String(),
    flowAlias: t.String(),
  }),
  deleteByRealmAuthenticationFlowsByFlowAliasParams: t.Object({
    realm: t.String(),
    flowAlias: t.String(),
  }),
  getByRealmAuthenticationFormActionProvidersParams: t.Object({ realm: t.String() }),
  getByRealmAuthenticationFormActionProvidersResponse2XX: t.Array(t.Object({})),
  getByRealmAuthenticationFormProvidersParams: t.Object({ realm: t.String() }),
  getByRealmAuthenticationFormProvidersResponse2XX: t.Array(t.Object({})),
  getByRealmAuthenticationPerClientConfigDescriptionParams: t.Object({ realm: t.String() }),
  getByRealmAuthenticationPerClientConfigDescriptionResponse2XX: t.Object({}),
  postByRealmAuthenticationRegisterRequiredActionParams: t.Object({ realm: t.String() }),
  postByRealmAuthenticationRegisterRequiredActionBody: t.Object({}),
  getByRealmAuthenticationRequiredActionsParams: t.Object({ realm: t.String() }),
  getByRealmAuthenticationRequiredActionsResponse2XX: t.Array(
    RequiredActionProviderRepresentationSchema,
  ),
  getByRealmAuthenticationRequiredActionsByAliasParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  putByRealmAuthenticationRequiredActionsByAliasParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  deleteByRealmAuthenticationRequiredActionsByAliasParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  postByRealmAuthenticationRequiredActionsByAliasLowerPriorityParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  postByRealmAuthenticationRequiredActionsByAliasRaisePriorityParams: t.Object({
    realm: t.String(),
    alias: t.String(),
  }),
  getByRealmAuthenticationUnregisteredRequiredActionsParams: t.Object({ realm: t.String() }),
  getByRealmAuthenticationUnregisteredRequiredActionsResponse2XX: t.Array(t.Object({})),
} as const

export type AuthenticationModel = {
  [k in keyof typeof AuthenticationModel]: UnwrapSchema<(typeof AuthenticationModel)[k]>
}
