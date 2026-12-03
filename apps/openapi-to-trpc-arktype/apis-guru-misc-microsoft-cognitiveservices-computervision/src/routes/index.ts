import { initTRPC } from '@trpc/server'
import { analyzeRouter } from './analyze'
import { areaOfInterestRouter } from './area-of-interest'
import { describeRouter } from './describe'
import { detectRouter } from './detect'
import { generateThumbnailRouter } from './generate-thumbnail'
import { modelsRouter } from './models'
import { ocrRouter } from './ocr'
import { tagRouter } from './tag'

const t = initTRPC.create()

export const appRouter = t.router({
  analyze: analyzeRouter,
  areaOfInterest: areaOfInterestRouter,
  describe: describeRouter,
  detect: detectRouter,
  generateThumbnail: generateThumbnailRouter,
  models: modelsRouter,
  ocr: ocrRouter,
  tag: tagRouter,
})
