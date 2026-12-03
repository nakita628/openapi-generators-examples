import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(RadarrSettingsSchema)) } },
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
                v.partial(
                  v.object({ server: RadarrSettingsSchema, profiles: ServiceProfileSchema }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        radarrId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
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
          content: { 'application/json': { schema: resolver(v.array(SonarrSettingsSchema)) } },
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
                v.partial(
                  v.object({ server: SonarrSettingsSchema, profiles: ServiceProfileSchema }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        sonarrId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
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
          content: { 'application/json': { schema: resolver(v.array(SonarrSeriesSchema)) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        tmdbId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [0] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
