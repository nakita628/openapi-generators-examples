import { Elysia } from 'elysia'
import {
  ErrorConflictSchema,
  ErrorForbiddenSchema,
  ErrorInvalidCredentialsSchema,
  FormattedApiStackRegionSchema,
  FormattedApiStackRegionAnyOfSchema,
  FormattedApiStackRegionAnyOf1Schema,
  ApiSchema,
  ApiAnyOfSchema,
  ApiAnyOf1Schema,
  ApiAnyOf2Schema,
  GatewaySchema,
  GetStackRegions200ResponseSchema,
  GraphiteSchema,
  MimirSchema,
  OtlpSchema,
  OtlpPrivateConnectivityInfoSchema,
  PdcPrivateConnectivityInfoSchema,
  PdcPrivateConnectivityInfoAnyOfSchema,
  PdcPrivateConnectivityInfoAnyOf1Schema,
  PdcPrivateConnectivityInfoAnyOf2Schema,
  PdcPrivateConnectivityInfoAnyOf3Schema,
  PdcPrivateConnectivityInfoAnyOf4Schema,
} from '../../components/schemas'
import { StackRegionsModel } from './model'

export const stackRegions = new Elysia()
  .model({
    ErrorConflict: ErrorConflictSchema,
    ErrorForbidden: ErrorForbiddenSchema,
    ErrorInvalidCredentials: ErrorInvalidCredentialsSchema,
    FormattedApiStackRegion: FormattedApiStackRegionSchema,
    FormattedApiStackRegionAnyOf: FormattedApiStackRegionAnyOfSchema,
    FormattedApiStackRegionAnyOf1: FormattedApiStackRegionAnyOf1Schema,
    Api: ApiSchema,
    ApiAnyOf: ApiAnyOfSchema,
    ApiAnyOf1: ApiAnyOf1Schema,
    ApiAnyOf2: ApiAnyOf2Schema,
    Gateway: GatewaySchema,
    GetStackRegions200Response: GetStackRegions200ResponseSchema,
    Graphite: GraphiteSchema,
    Mimir: MimirSchema,
    Otlp: OtlpSchema,
    OtlpPrivateConnectivityInfo: OtlpPrivateConnectivityInfoSchema,
    PdcPrivateConnectivityInfo: PdcPrivateConnectivityInfoSchema,
    PdcPrivateConnectivityInfoAnyOf: PdcPrivateConnectivityInfoAnyOfSchema,
    PdcPrivateConnectivityInfoAnyOf1: PdcPrivateConnectivityInfoAnyOf1Schema,
    PdcPrivateConnectivityInfoAnyOf2: PdcPrivateConnectivityInfoAnyOf2Schema,
    PdcPrivateConnectivityInfoAnyOf3: PdcPrivateConnectivityInfoAnyOf3Schema,
    PdcPrivateConnectivityInfoAnyOf4: PdcPrivateConnectivityInfoAnyOf4Schema,
  })
  .get('/stack-regions', ({ query }) => { throw new Error('Not implemented') }, {
    query: StackRegionsModel.getStackRegionsQuery,
    response: {
      200: 'GetStackRegions200Response',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      409: 'ErrorConflict',
    },
    detail: { tags: ['stack-regions'], operationId: 'getStackRegions' },
  })
  .get('/stack-regions/closest', ({ query }) => { throw new Error('Not implemented') }, {
    query: StackRegionsModel.getClosestStackRegionQuery,
    response: { 200: 'FormattedApiStackRegion', 409: 'ErrorConflict' },
    detail: { tags: ['stack-regions'], operationId: 'getClosestStackRegion' },
  })
