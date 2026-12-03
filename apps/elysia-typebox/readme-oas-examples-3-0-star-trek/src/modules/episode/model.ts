import { t, type UnwrapSchema } from 'elysia'

export const EpisodeModel = {
  getEpisodeQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getEpisodeSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postEpisodeSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postEpisodeSearchBody: t.Object({
    title: t.Optional(t.String({ description: 'Episode title' })),
    seasonNumberFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimal season number',
      }),
    ),
    seasonNumberTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximal season number',
      }),
    ),
    episodeNumberFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimal episode number in season',
      }),
    ),
    episodeNumberTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximal episode number in season',
      }),
    ),
    productionSerialNumber: t.Optional(t.String({ description: 'Production serial number' })),
    featureLength: t.Optional(
      t.BooleanString({ description: 'Whether it should be a feature length episode' }),
    ),
    stardateFrom: t.Optional(
      t.Numeric({ format: 'float', description: 'Starting stardate of episode story' }),
    ),
    stardateTo: t.Optional(
      t.Numeric({ format: 'float', description: 'Ending stardate of episode story' }),
    ),
    yearFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Starting year of episode story',
      }),
    ),
    yearTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Ending year of episode story',
      }),
    ),
    usAirDateFrom: t.Optional(
      t.Date({ description: 'Minimal date the episode was first aired in the United States' }),
    ),
    usAirDateTo: t.Optional(
      t.Date({ description: 'Maximal date the episode was first aired in the United States' }),
    ),
    finalScriptDateFrom: t.Optional(
      t.Date({ description: 'Minimal date the episode script was completed' }),
    ),
    finalScriptDateTo: t.Optional(
      t.Date({ description: 'Maximal date the episode script was completed' }),
    ),
  }),
} as const

export type EpisodeModel = {
  [k in keyof typeof EpisodeModel]: UnwrapSchema<(typeof EpisodeModel)[k]>
}
