import { initTRPC } from '@trpc/server'
import { classificationInclusionsRouter } from './classification-inclusions'
import { classificationsRouter } from './classifications'
import { creditsRouter } from './credits'
import { episodesRouter } from './episodes'
import { imagesRouter } from './images'
import { mediaAssetsRouter } from './media-assets'
import { networksRouter } from './networks'
import { peopleRouter } from './people'
import { seasonsRouter } from './seasons'
import { seriesRouter } from './series'

const t = initTRPC.create()

export const appRouter = t.router({
  classificationInclusions: classificationInclusionsRouter,
  classifications: classificationsRouter,
  credits: creditsRouter,
  episodes: episodesRouter,
  images: imagesRouter,
  mediaAssets: mediaAssetsRouter,
  networks: networksRouter,
  people: peopleRouter,
  seasons: seasonsRouter,
  series: seriesRouter,
})
