import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  RadarrSettingsSchema,
  SonarrSettingsSchema,
  ServiceProfileSchema,
  SonarrSeriesSchema,
} from '../components'

export const serviceHandler = new Hono()
  .get(
    '/service/radarr',
    describeRoute({
      summary: 'Get non-sensitive Radarr server list',
      description: 'Returns a list of Radarr server IDs and names in a JSON object.',
      tags: ['service'],
      responses: {
        '200': {
          description: 'Request successful',
          content: { 'application/json': { schema: resolver(type(RadarrSettingsSchema).array()) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service/radarr/:radarrId',
    describeRoute({
      summary: 'Get Radarr server quality profiles and root folders',
      description:
        "Returns a Radarr server's quality profile and root folder details in a JSON object.",
      tags: ['service'],
      responses: {
        '200': {
          description: 'Request successful',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'server?': RadarrSettingsSchema, 'profiles?': ServiceProfileSchema }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        radarrId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service/sonarr',
    describeRoute({
      summary: 'Get non-sensitive Sonarr server list',
      description: 'Returns a list of Sonarr server IDs and names in a JSON object.',
      tags: ['service'],
      responses: {
        '200': {
          description: 'Request successful',
          content: { 'application/json': { schema: resolver(type(SonarrSettingsSchema).array()) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service/sonarr/:sonarrId',
    describeRoute({
      summary: 'Get Sonarr server quality profiles and root folders',
      description:
        "Returns a Sonarr server's quality profile and root folder details in a JSON object.",
      tags: ['service'],
      responses: {
        '200': {
          description: 'Request successful',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'server?': SonarrSettingsSchema, 'profiles?': ServiceProfileSchema }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        sonarrId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service/sonarr/lookup/:tmdbId',
    describeRoute({
      summary: 'Get series from Sonarr',
      description: 'Returns a list of series returned by searching for the name in Sonarr.',
      tags: ['service'],
      responses: {
        '200': {
          description: 'Request successful',
          content: { 'application/json': { schema: resolver(type(SonarrSeriesSchema).array()) } },
        },
      },
    }),
    validator(
      'param',
      type({
        tmdbId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
