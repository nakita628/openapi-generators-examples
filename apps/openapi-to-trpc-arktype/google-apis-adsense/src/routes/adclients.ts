import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdClientsSchema,
  AdCodeSchema,
  AdUnitSchema,
  AdUnitsSchema,
  CustomChannelSchema,
  CustomChannelsSchema,
  UrlChannelsSchema,
} from '../components'

const t = initTRPC.create()

export const adclientsRouter = t.router({
  getAdclients: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 10000',
        'pageToken?': 'string',
      }),
    )
    .output(AdClientsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdclientsAdClientIdAdunits: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        adClientId: 'string',
        'includeInactive?': 'boolean',
        'maxResults?': 'number.integer >= 0 & number.integer <= 10000',
        'pageToken?': 'string',
      }),
    )
    .output(AdUnitsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdclientsAdClientIdAdunitsAdUnitId: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        adClientId: 'string',
        adUnitId: 'string',
      }),
    )
    .output(AdUnitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdclientsAdClientIdAdunitsAdUnitIdAdcode: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        adClientId: 'string',
        adUnitId: 'string',
      }),
    )
    .output(AdCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdclientsAdClientIdAdunitsAdUnitIdCustomchannels: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        adClientId: 'string',
        adUnitId: 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 10000',
        'pageToken?': 'string',
      }),
    )
    .output(CustomChannelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdclientsAdClientIdCustomchannels: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        adClientId: 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 10000',
        'pageToken?': 'string',
      }),
    )
    .output(CustomChannelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdclientsAdClientIdCustomchannelsCustomChannelId: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        adClientId: 'string',
        customChannelId: 'string',
      }),
    )
    .output(CustomChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdclientsAdClientIdCustomchannelsCustomChannelIdAdunits: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        adClientId: 'string',
        customChannelId: 'string',
        'includeInactive?': 'boolean',
        'maxResults?': 'number.integer >= 0 & number.integer <= 10000',
        'pageToken?': 'string',
      }),
    )
    .output(AdUnitsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdclientsAdClientIdUrlchannels: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        adClientId: 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 10000',
        'pageToken?': 'string',
      }),
    )
    .output(UrlChannelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
