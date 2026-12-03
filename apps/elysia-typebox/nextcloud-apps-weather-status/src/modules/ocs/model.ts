import { t, type UnwrapSchema } from 'elysia'
import {
  ForecastSchema,
  LocationWithModeSchema,
  LocationWithSuccessSchema,
  OCSMetaSchema,
  SuccessSchema,
} from '../../components/schemas'

export const OcsModel = {
  weatherStatusSetModeHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  weatherStatusSetModeBody: t.Object({
    mode: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'New mode' }),
  }),
  weatherStatusSetModeResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: SuccessSchema }),
  }),
  weatherStatusSetModeResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  weatherStatusUsePersonalAddressHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  weatherStatusUsePersonalAddressResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: LocationWithSuccessSchema }),
  }),
  weatherStatusUsePersonalAddressResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  weatherStatusGetLocationHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  weatherStatusGetLocationResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: LocationWithModeSchema }),
  }),
  weatherStatusGetLocationResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  weatherStatusSetLocationHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  weatherStatusSetLocationBody: t.Object({
    address: t.Optional(
      t.Union([t.String({ description: 'Any approximative or exact address' }), t.Null()]),
    ),
    lat: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Latitude in decimal degree format' }),
        t.Null(),
      ]),
    ),
    lon: t.Optional(
      t.Union([
        t.Number({ format: 'double', description: 'Longitude in decimal degree format' }),
        t.Null(),
      ]),
    ),
  }),
  weatherStatusSetLocationResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: LocationWithSuccessSchema }),
  }),
  weatherStatusSetLocationResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  weatherStatusGetForecastHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  weatherStatusGetForecastResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Union([t.Array(ForecastSchema), t.Object({ error: t.String() })]),
    }),
  }),
  weatherStatusGetForecastResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  weatherStatusGetForecastResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: SuccessSchema }),
  }),
  weatherStatusGetFavoritesHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  weatherStatusGetFavoritesResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(t.String()) }),
  }),
  weatherStatusGetFavoritesResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  weatherStatusSetFavoritesHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  weatherStatusSetFavoritesBody: t.Object({
    favorites: t.Array(t.String(), { description: 'Favorite addresses' }),
  }),
  weatherStatusSetFavoritesResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: SuccessSchema }),
  }),
  weatherStatusSetFavoritesResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
} as const

export type OcsModel = { [k in keyof typeof OcsModel]: UnwrapSchema<(typeof OcsModel)[k]> }
