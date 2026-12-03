import { Hono } from 'hono'
import {
  postV1AllowlistPrivateHandler,
  getV1AllowlistPrivateAllHandler,
  getV1AllowlistPrivateAllResourceTypeHandler,
  getV1AllowlistPrivateIpAddressHandler,
  getV1AllowlistPrivateAllowlistIdHandler,
  putV1AllowlistPrivateAllowlistIdHandler,
  deleteV1AllowlistPrivateAllowlistIdHandler,
  getV1AllowlistPrivateAllowlistIdContentHandler,
  putV1AllowlistPrivateAllowlistIdContentHandler,
  deleteV1AllowlistPrivateAllowlistIdContentHandler,
  putV1AllowlistPrivateAllowlistIdOriginHandler,
  getV1AllowlistPublicAllHandler,
  getV1AllowlistPublicAllResourceTypeHandler,
  getV1AllowlistPublicIpAddressHandler,
  getV1AllowlistPublicOwnedHandler,
  getV1AllowlistPublicOwnedResourceTypeHandler,
  getV1AllowlistPublicAllowlistIdHandler,
  putV1AllowlistPublicAllowlistIdHandler,
  deleteV1AllowlistPublicAllowlistIdHandler,
  putV1AllowlistPublicAllowlistIdOriginHandler,
  getV1AsnIpIpAddressHandler,
  postV1AsnPrefixHandler,
  getV1AsnRegistryAllHandler,
  getV1AsnRegistryCodeHandler,
  getV1AsnStatusAllHandler,
  getV1AsnStatusCodeHandler,
  getV1AsnNumberHandler,
  getV1AsnNumberPrefixesHandler,
  postV1AssessIpHandler,
  postV1AssessIpCsvHandler,
  getV1AssessIpIpAddressHandler,
  getV1DatacenterIpIpAddressHandler,
  postV1DatacenterPrefixHandler,
  getV1DatacenterDatacenterIdHandler,
  getV1DatacenterDatacenterIdPrefixesHandler,
  getV1DatasetIpHandler,
  getV1DatasetIpNameHandler,
  postV1DenylistPrivateHandler,
  getV1DenylistPrivateAllHandler,
  getV1DenylistPrivateAllResourceTypeHandler,
  getV1DenylistPrivateIpAddressHandler,
  getV1DenylistPrivateDenylistIdHandler,
  putV1DenylistPrivateDenylistIdHandler,
  deleteV1DenylistPrivateDenylistIdHandler,
  getV1DenylistPrivateDenylistIdContentHandler,
  putV1DenylistPrivateDenylistIdContentHandler,
  deleteV1DenylistPrivateDenylistIdContentHandler,
  putV1DenylistPrivateDenylistIdOriginHandler,
  getV1DenylistPublicAllHandler,
  getV1DenylistPublicAllResourceTypeHandler,
  getV1DenylistPublicIpAddressHandler,
  getV1DenylistPublicOwnedHandler,
  getV1DenylistPublicOwnedResourceTypeHandler,
  getV1DenylistPublicDenylistIdHandler,
  putV1DenylistPublicDenylistIdHandler,
  deleteV1DenylistPublicDenylistIdHandler,
  putV1DenylistPublicDenylistIdOriginHandler,
  getV1DenylistReportedIpHandler,
  deleteV1DenylistReportedIpAllHandler,
  getV1DenylistReportedIpIpAddressHandler,
  deleteV1DenylistReportedIpIpAddressHandler,
  postV1GeoHandler,
  postV1GeoCsvHandler,
  getV1GeoIpAddressHandler,
  getV1LogIpIdLogchangeIdHandler,
  getV1LogIpIpAddressHandler,
  getV1OriginHandler,
  putV1OriginHandler,
  getV1OriginAddressesHandler,
  getV1OriginAllHandler,
  getV1OriginClientAnalysisHandler,
  getV1OriginCookiesHandler,
  getV1OriginScriptsHandler,
  postV1OriginStatusHandler,
  getV1OriginStatusDetailStatusIdHandler,
  getV1OriginStatusDetailsHandler,
  getV1OriginTrafficAnalysisHandler,
  postV1OriginTokenHandler,
  deleteV1OriginTokenHandler,
  getV1OriginTokenAllHandler,
  putV1OriginTokenDisableHandler,
  putV1OriginTokenEnableHandler,
  postV1OriginTokenNewHandler,
  getV1SourceIpHandler,
  getV1SourceIpSourceHandler,
  getV1SourceIpSourceRangeTimeRangeHandler,
  getV1TokenHandler,
  getV1TokenActivityHandler,
  postV1UaHandler,
  postV1UaCsvHandler,
  getV1UaDeviceCodeHandler,
  getV1UaFamilyCodeHandler,
  getV1UaOsCodeHandler,
  getV1UaTypeCodeHandler,
  getV1UaVendorCodeHandler,
  getV1UaUserAgentUrlencodedHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/allowlist/private',
    postV1AllowlistPrivateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/allowlist/private/all',
    getV1AllowlistPrivateAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/allowlist/private/all/:resource_type',
    getV1AllowlistPrivateAllResourceTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/allowlist/private/ip/:address',
    getV1AllowlistPrivateIpAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/allowlist/private/:allowlist_id',
    getV1AllowlistPrivateAllowlistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/allowlist/private/:allowlist_id',
    putV1AllowlistPrivateAllowlistIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/allowlist/private/:allowlist_id',
    deleteV1AllowlistPrivateAllowlistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/allowlist/private/:allowlist_id/content',
    getV1AllowlistPrivateAllowlistIdContentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/allowlist/private/:allowlist_id/content',
    putV1AllowlistPrivateAllowlistIdContentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/allowlist/private/:allowlist_id/content',
    deleteV1AllowlistPrivateAllowlistIdContentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/allowlist/private/:allowlist_id/origin',
    putV1AllowlistPrivateAllowlistIdOriginHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/allowlist/public/all',
    getV1AllowlistPublicAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/allowlist/public/all/:resource_type',
    getV1AllowlistPublicAllResourceTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/allowlist/public/ip/:address',
    getV1AllowlistPublicIpAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/allowlist/public/owned',
    getV1AllowlistPublicOwnedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/allowlist/public/owned/:resource_type',
    getV1AllowlistPublicOwnedResourceTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/allowlist/public/:allowlist_id',
    getV1AllowlistPublicAllowlistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/allowlist/public/:allowlist_id',
    putV1AllowlistPublicAllowlistIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/allowlist/public/:allowlist_id',
    deleteV1AllowlistPublicAllowlistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/allowlist/public/:allowlist_id/origin',
    putV1AllowlistPublicAllowlistIdOriginHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/asn/ip/:ip_address',
    getV1AsnIpIpAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/asn/prefix',
    postV1AsnPrefixHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/asn/registry/all',
    getV1AsnRegistryAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/asn/registry/:code',
    getV1AsnRegistryCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/asn/status/all',
    getV1AsnStatusAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/asn/status/:code',
    getV1AsnStatusCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/asn/:number',
    getV1AsnNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/asn/:number/prefixes',
    getV1AsnNumberPrefixesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/assess/ip',
    postV1AssessIpHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/assess/ip/csv',
    postV1AssessIpCsvHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/assess/ip/:ip_address',
    getV1AssessIpIpAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/datacenter/ip/:ip_address',
    getV1DatacenterIpIpAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/datacenter/prefix',
    postV1DatacenterPrefixHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/datacenter/:datacenter_id',
    getV1DatacenterDatacenterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/datacenter/:datacenter_id/prefixes',
    getV1DatacenterDatacenterIdPrefixesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/dataset/ip',
    getV1DatasetIpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/dataset/ip/:name',
    getV1DatasetIpNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/denylist/private',
    postV1DenylistPrivateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/denylist/private/all',
    getV1DenylistPrivateAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/denylist/private/all/:resource_type',
    getV1DenylistPrivateAllResourceTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/denylist/private/ip/:address',
    getV1DenylistPrivateIpAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/denylist/private/:denylist_id',
    getV1DenylistPrivateDenylistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/denylist/private/:denylist_id',
    putV1DenylistPrivateDenylistIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/denylist/private/:denylist_id',
    deleteV1DenylistPrivateDenylistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/denylist/private/:denylist_id/content',
    getV1DenylistPrivateDenylistIdContentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/denylist/private/:denylist_id/content',
    putV1DenylistPrivateDenylistIdContentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/denylist/private/:denylist_id/content',
    deleteV1DenylistPrivateDenylistIdContentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/denylist/private/:denylist_id/origin',
    putV1DenylistPrivateDenylistIdOriginHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/denylist/public/all',
    getV1DenylistPublicAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/denylist/public/all/:resource_type',
    getV1DenylistPublicAllResourceTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/denylist/public/ip/:address',
    getV1DenylistPublicIpAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/denylist/public/owned',
    getV1DenylistPublicOwnedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/denylist/public/owned/:resource_type',
    getV1DenylistPublicOwnedResourceTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/denylist/public/:denylist_id',
    getV1DenylistPublicDenylistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/denylist/public/:denylist_id',
    putV1DenylistPublicDenylistIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/denylist/public/:denylist_id',
    deleteV1DenylistPublicDenylistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/denylist/public/:denylist_id/origin',
    putV1DenylistPublicDenylistIdOriginHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/denylist/reported/ip',
    getV1DenylistReportedIpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/denylist/reported/ip/all',
    deleteV1DenylistReportedIpAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/denylist/reported/ip/:ip_address',
    getV1DenylistReportedIpIpAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/denylist/reported/ip/:ip_address',
    deleteV1DenylistReportedIpIpAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/geo',
    postV1GeoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/geo/csv',
    postV1GeoCsvHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/geo/:ip_address',
    getV1GeoIpAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/log/ip/id/:logchange_id',
    getV1LogIpIdLogchangeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/log/ip/:ip_address',
    getV1LogIpIpAddressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/origin',
    getV1OriginHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/origin',
    putV1OriginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/origin/addresses',
    getV1OriginAddressesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/origin/all',
    getV1OriginAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/origin/client/analysis',
    getV1OriginClientAnalysisHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/origin/cookies',
    getV1OriginCookiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/origin/scripts',
    getV1OriginScriptsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/origin/status',
    postV1OriginStatusHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/origin/status/detail/:status_id',
    getV1OriginStatusDetailStatusIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/origin/status/details',
    getV1OriginStatusDetailsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/origin/traffic/analysis',
    getV1OriginTrafficAnalysisHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/origin_token',
    postV1OriginTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/origin_token',
    deleteV1OriginTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/origin_token/all',
    getV1OriginTokenAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/origin_token/disable',
    putV1OriginTokenDisableHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/origin_token/enable',
    putV1OriginTokenEnableHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/origin_token/new',
    postV1OriginTokenNewHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/source/ip',
    getV1SourceIpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/source/ip/:source',
    getV1SourceIpSourceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/source/ip/:source/range/:time_range',
    getV1SourceIpSourceRangeTimeRangeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/token',
    getV1TokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/token/activity',
    getV1TokenActivityHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ua',
    postV1UaHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ua/csv',
    postV1UaCsvHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ua/device/:code',
    getV1UaDeviceCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ua/family/:code',
    getV1UaFamilyCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ua/os/:code',
    getV1UaOsCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ua/type/:code',
    getV1UaTypeCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ua/vendor/:code',
    getV1UaVendorCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ua/:user_agent_urlencoded',
    getV1UaUserAgentUrlencodedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
