import { t, type UnwrapSchema } from 'elysia'
import { PodcastSchema, PodcastEpisodeSchema } from '../../components/schemas'

export const ApiModel = {
  createPodcastBody: t.Form({ file_logo: t.File(), podcast: PodcastSchema }),
  getPodcastParams: t.Object({ podcastKey: t.String() }),
  updatePodcastParams: t.Object({ podcastKey: t.String() }),
  updatePodcastBody: t.Form({ file_logo: t.Optional(t.File()), podcast: PodcastSchema }),
  deletePodcastParams: t.Object({ podcastKey: t.String() }),
  getPodcastEpisodesParams: t.Object({ podcastKey: t.String() }),
  getPodcastEpisodesQuery: t.Object({
    limit: t.Optional(t.String({ default: '10' })),
    offset: t.Optional(t.String({ default: '0' })),
  }),
  createPodcastEpisodeParams: t.Object({ podcastKey: t.String() }),
  createPodcastEpisodeBody: t.Form({
    episode: PodcastEpisodeSchema,
    file_logo: t.File(),
    file_media: t.File(),
  }),
  getPodcastEpisodeParams: t.Object({ podcastKey: t.String(), episodeKey: t.String() }),
  updatePodcastEpisodeParams: t.Object({ podcastKey: t.String(), episodeKey: t.String() }),
  updatePodcastEpisodeBody: t.Form({
    episode: PodcastEpisodeSchema,
    file_logo: t.Optional(t.File()),
  }),
  deletePodcast_1Params: t.Object({ podcastKey: t.String(), episodeKey: t.String() }),
  getPartnerAggregatorStationsQuery: t.Object({
    page: t.Optional(t.String({ default: '1' })),
    hitsPerPage: t.Optional(t.String({ default: '10' })),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
