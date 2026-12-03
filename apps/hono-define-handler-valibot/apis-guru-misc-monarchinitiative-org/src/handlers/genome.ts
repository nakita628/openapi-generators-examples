import { Hono } from 'hono'
import { getGenomeFeaturesWithinBuildReferenceBeginEndHandler } from '../routes'

export const genomeHandler = new Hono().get(
  '/genome/features/within/:build/:reference/:begin/:end',
  getGenomeFeaturesWithinBuildReferenceBeginEndHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
