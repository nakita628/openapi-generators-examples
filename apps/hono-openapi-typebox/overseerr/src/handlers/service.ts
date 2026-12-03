import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  RadarrSettingsSchema,
  SonarrSettingsSchema,
  ServiceProfileSchema,
  SonarrSeriesSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(RadarrSettingsSchema))),
            },
          },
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
                toStandardSchemaV1(
                  Type.Object({
                    server: Type.Optional(RadarrSettingsSchema),
                    profiles: Type.Optional(ServiceProfileSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          radarrId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SonarrSettingsSchema))),
            },
          },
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
                toStandardSchemaV1(
                  Type.Object({
                    server: Type.Optional(SonarrSettingsSchema),
                    profiles: Type.Optional(ServiceProfileSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sonarrId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SonarrSeriesSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          tmdbId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
