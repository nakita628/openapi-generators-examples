import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  CreateClientProfileQuery: t.Object({
    ttl: t.Optional(t.Integer({ maximum: 9007199254740991, example: 365 })),
  }),
  CreateClientProfileHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  CreateClientProfileResponse201: t.Object({}),
  CreateOrUpdateProfileSchemaHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  CreateOrUpdateProfileSchemaResponse201: t.Object({}),
  GetProfileParams: t.Object({
    profileId: t.String({ example: '70caf394-8534-447e-a0ca-1803c669c771' }),
  }),
  GetProfileQuery: t.Object({ alternativeKey: t.Optional(t.String({ example: 'email' })) }),
  GetProfileHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  GetProfileResponse200: t.Array(t.Unknown()),
  DeleteClientProfileParams: t.Object({
    profileId: t.String({ example: '70caf394-8534-447e-a0ca-1803c669c771' }),
  }),
  DeleteClientProfileHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  UpdateClientProfileParams: t.Object({
    profileId: t.String({ example: '70caf394-8534-447e-a0ca-1803c669c771' }),
  }),
  UpdateClientProfileQuery: t.Object({
    alternativeKey: t.Optional(t.String({ example: 'email' })),
    ttl: t.Optional(t.Integer({ maximum: 9007199254740991, example: 365 })),
  }),
  UpdateClientProfileHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  UpdateClientProfileBody: t.Object({
    birthDate: t.Optional(t.Unknown()),
    document: t.Optional(t.Unknown()),
    documentType: t.Optional(t.Unknown()),
    email: t.Optional(t.Unknown()),
    firstName: t.Optional(t.Unknown()),
    lastName: t.Optional(t.Unknown()),
  }),
  UpdateClientProfileResponse200: t.Object({}),
  GetClientAddressesParams: t.Object({
    profileId: t.String({ example: '70caf394-8534-447e-a0ca-1803c669c771' }),
  }),
  GetClientAddressesQuery: t.Object({ alternativeKey: t.Optional(t.String({ example: 'email' })) }),
  GetClientAddressesHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  GetClientAddressesResponse200: t.Array(t.Unknown()),
  CreateClientAddressParams: t.Object({
    profileId: t.String({ example: '70caf394-8534-447e-a0ca-1803c669c771' }),
  }),
  CreateClientAddressQuery: t.Object({
    alternativeKey: t.Optional(t.String({ example: 'email' })),
  }),
  CreateClientAddressHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  CreateClientAddressResponse201: t.Object({}),
  GetUnmaskedClientAddressesParams: t.Object({
    profileId: t.String({ example: '70caf394-8534-447e-a0ca-1803c669c771' }),
  }),
  GetUnmaskedClientAddressesQuery: t.Object({
    alternativeKey: t.Optional(t.String({ example: 'email' })),
  }),
  GetUnmaskedClientAddressesHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  GetUnmaskedClientAddressesResponse200: t.Array(t.Object({})),
  GetAddressParams: t.Object({
    profileId: t.String({ example: '70caf394-8534-447e-a0ca-1803c669c771' }),
    addressId: t.String({ example: 'bf82180e-cf9e-4089-9af6-ae1518555992' }),
  }),
  GetAddressQuery: t.Object({ alternativeKey: t.Optional(t.String({ example: 'email' })) }),
  GetAddressHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  GetAddressResponse200: t.Object({}),
  DeleteAddressParams: t.Object({
    profileId: t.String({ example: '70caf394-8534-447e-a0ca-1803c669c771' }),
    addressId: t.String({ example: 'bf82180e-cf9e-4089-9af6-ae1518555992' }),
  }),
  DeleteAddressQuery: t.Object({ alternativeKey: t.Optional(t.String({ example: 'email' })) }),
  DeleteAddressHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  UpdateClientAddressParams: t.Object({
    profileId: t.String({ example: '70caf394-8534-447e-a0ca-1803c669c771' }),
    addressId: t.String({ example: 'bf82180e-cf9e-4089-9af6-ae1518555992' }),
  }),
  UpdateClientAddressQuery: t.Object({
    alternativeKey: t.Optional(t.String({ example: 'email' })),
  }),
  UpdateClientAddressHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  UpdateClientAddressBody: t.Object({
    administrativeAreaLevel1: t.Optional(t.Unknown()),
    countryCode: t.Optional(t.Unknown()),
    countryName: t.Optional(t.Unknown()),
    locality: t.Optional(t.Unknown()),
    localityAreaLevel1: t.Optional(t.Unknown()),
    postalCode: t.Optional(t.Unknown()),
    route: t.Optional(t.Unknown()),
    streetNumber: t.Optional(t.Unknown()),
  }),
  UpdateClientAddressResponse200: t.Object({}),
  GetUnmaskedAddressParams: t.Object({
    profileId: t.String({ example: '70caf394-8534-447e-a0ca-1803c669c771' }),
    addressId: t.String({ example: 'bf82180e-cf9e-4089-9af6-ae1518555992' }),
  }),
  GetUnmaskedAddressQuery: t.Object({
    reason: t.String({ example: 'data-validation' }),
    alternativeKey: t.Optional(t.String({ example: 'email' })),
  }),
  GetUnmaskedAddressHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  GetUnmaskedAddressResponse200: t.Object({}),
  GetAddressByVersionParams: t.Object({
    profileId: t.String({ example: '70caf394-8534-447e-a0ca-1803c669c771' }),
    addressId: t.String({ example: 'bf82180e-cf9e-4089-9af6-ae1518555992' }),
    addressVersionId: t.String({ example: '86dfae79-1d23-43f2-a643-2fc8f1839461' }),
  }),
  GetAddressByVersionQuery: t.Object({
    reason: t.String({ example: 'data-validation' }),
    alternativeKey: t.Optional(t.String({ example: 'email' })),
  }),
  GetAddressByVersionHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  GetAddressByVersionResponse200: t.Object({}),
  GetUnmaskedAddressByVersionParams: t.Object({
    profileId: t.String({ example: '70caf394-8534-447e-a0ca-1803c669c771' }),
    addressId: t.String({ example: 'bf82180e-cf9e-4089-9af6-ae1518555992' }),
    addressVersionId: t.String({ example: '86dfae79-1d23-43f2-a643-2fc8f1839461' }),
  }),
  GetUnmaskedAddressByVersionQuery: t.Object({
    reason: t.String({ example: 'data-validation' }),
    alternativeKey: t.Optional(t.String({ example: 'email' })),
  }),
  GetUnmaskedAddressByVersionHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  GetUnmaskedAddressByVersionResponse200: t.Object({}),
  GetPurchaseInformationParams: t.Object({
    profileId: t.String({ example: '70caf394-8534-447e-a0ca-1803c669c771' }),
  }),
  GetPurchaseInformationQuery: t.Object({
    alternativeKey: t.Optional(t.String({ example: 'email' })),
  }),
  GetPurchaseInformationHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  GetPurchaseInformationResponse200: t.Array(t.Unknown()),
  CreatePurchaseInformationParams: t.Object({
    profileId: t.String({ example: '70caf394-8534-447e-a0ca-1803c669c771' }),
  }),
  CreatePurchaseInformationQuery: t.Object({
    alternativeKey: t.Optional(t.String({ example: 'email' })),
  }),
  CreatePurchaseInformationHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  CreatePurchaseInformationBody: t.Unknown(),
  CreatePurchaseInformationResponse201: t.Object({}),
  DeletePurchaseInformationParams: t.Object({
    profileId: t.String({ example: '70caf394-8534-447e-a0ca-1803c669c771' }),
  }),
  DeletePurchaseInformationQuery: t.Object({
    alternativeKey: t.Optional(t.String({ example: 'email' })),
  }),
  DeletePurchaseInformationHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  UpdatePurchaseInformationParams: t.Object({
    profileId: t.String({ example: '70caf394-8534-447e-a0ca-1803c669c771' }),
  }),
  UpdatePurchaseInformationQuery: t.Object({
    alternativeKey: t.Optional(t.String({ example: 'email' })),
  }),
  UpdatePurchaseInformationHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  UpdatePurchaseInformationBody: t.Unknown(),
  UpdatePurchaseInformationResponse200: t.Object({}),
  GetUnmaskedPurchaseInformationParams: t.Object({
    profileId: t.String({ example: '70caf394-8534-447e-a0ca-1803c669c771' }),
  }),
  GetUnmaskedPurchaseInformationHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  GetUnmaskedPurchaseInformationResponse200: t.Array(t.Object({})),
  GetUnmaskedProfileParams: t.Object({
    profileId: t.String({ example: '70caf394-8534-447e-a0ca-1803c669c771' }),
  }),
  GetUnmaskedProfileQuery: t.Object({
    reason: t.String({ example: 'data-validation' }),
    alternativeKey: t.Optional(t.String({ example: 'email' })),
  }),
  GetUnmaskedProfileHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  GetUnmaskedProfileResponse200: t.Array(t.Unknown()),
  GetProfileByVersionParams: t.Object({
    profileId: t.String({ example: '70caf394-8534-447e-a0ca-1803c669c771' }),
    profileVersionId: t.String({ example: '70caf394-8534-447e-a0ca-1803c669c771' }),
  }),
  GetProfileByVersionHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  GetProfileByVersionResponse200: t.Array(t.Unknown()),
  GetUnmaskedProfileByVersionParams: t.Object({
    profileId: t.String({ example: '70caf394-8534-447e-a0ca-1803c669c771' }),
    profileVersionId: t.String({ example: '70caf394-8534-447e-a0ca-1803c669c771' }),
  }),
  GetUnmaskedProfileByVersionQuery: t.Object({ reason: t.String({ example: 'data-validation' }) }),
  GetUnmaskedProfileByVersionHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  GetUnmaskedProfileByVersionResponse200: t.Array(t.Unknown()),
  CreateProspectHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  CreateProspectResponse201: t.Object({}),
  GetProspectParams: t.Object({
    prospectId: t.String({ example: '51clk394-8534-447e-a0ca-1803p669c987' }),
  }),
  GetProspectHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  GetProspectResponse200: t.Array(t.Unknown()),
  DeleteProspectParams: t.Object({
    prospectId: t.String({ example: '51clk394-8534-447e-a0ca-1803p669c987' }),
  }),
  DeleteProspectHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  UpdateProspectParams: t.Object({
    prospectId: t.String({ example: '51clk394-8534-447e-a0ca-1803p669c987' }),
  }),
  UpdateProspectHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  UpdateProspectBody: t.Unknown(),
  UpdateProspectResponse200: t.Object({}),
  GetUnmaskedProspectParams: t.Object({
    prospectId: t.String({ example: '51clk394-8534-447e-a0ca-1803p669c987' }),
  }),
  GetUnmaskedProspectQuery: t.Object({ reason: t.String({ example: 'data-validation' }) }),
  GetUnmaskedProspectHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  GetUnmaskedProspectResponse200: t.Array(t.Unknown()),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
