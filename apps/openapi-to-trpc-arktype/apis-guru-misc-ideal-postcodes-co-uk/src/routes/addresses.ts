import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddressLatitudeParamSchema,
  AddressLongitudeParamSchema,
  AddressResponseSchema,
  ApiKeyParamSchema,
  BiasCountryParamSchema,
  BiasLonLatParamSchema,
  BiasPostcodeAreaParamSchema,
  BiasPostcodeOutwardParamSchema,
  BiasPostcodeParamSchema,
  BiasPostcodeSectorParamSchema,
  BiasPosttownParamSchema,
  BiasThoroughfareParamSchema,
  BoxParamSchema,
  CountryParamSchema,
  FilterParamSchema,
  LimitParamSchema,
  PageParamSchema,
  PostTownParamSchema,
  PostcodeAreaParamSchema,
  PostcodeOutwardParamSchema,
  PostcodeParamSchema,
  PostcodeSectorParamSchema,
  PostcodeTypeParamSchema,
  SmallUserParamSchema,
  UPRNParamSchema,
} from '../components'

const t = initTRPC.create()

export const addressesRouter = t.router({
  getAddresses: t.procedure
    .input(
      type({
        api_key: ApiKeyParamSchema,
        'query?': 'string',
        'limit?': LimitParamSchema,
        'page?': PageParamSchema,
        'filter?': FilterParamSchema,
        'lon?': AddressLongitudeParamSchema,
        'lat?': AddressLatitudeParamSchema,
        'postcode_outward?': PostcodeOutwardParamSchema,
        'postcode?': PostcodeParamSchema,
        'postcode_area?': PostcodeAreaParamSchema,
        'postcode_sector?': PostcodeSectorParamSchema,
        'post_town?': PostTownParamSchema,
        'uprn?': UPRNParamSchema,
        'country?': CountryParamSchema,
        'postcode_type?': PostcodeTypeParamSchema,
        'su_organisation_indicator?': SmallUserParamSchema,
        'box?': BoxParamSchema,
        'bias_postcode_outward?': BiasPostcodeOutwardParamSchema,
        'bias_postcode?': BiasPostcodeParamSchema,
        'bias_postcode_area?': BiasPostcodeAreaParamSchema,
        'bias_postcode_sector?': BiasPostcodeSectorParamSchema,
        'bias_post_town?': BiasPosttownParamSchema,
        'bias_thoroughfare?': BiasThoroughfareParamSchema,
        'bias_country?': BiasCountryParamSchema,
        'bias_lonlat?': BiasLonLatParamSchema,
      }),
    )
    .output(AddressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
