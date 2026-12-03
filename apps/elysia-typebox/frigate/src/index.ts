import { Elysia } from 'elysia'
import { analytics } from './modules/analytics'
import { auth } from './modules/auth'
import { profile } from './modules/profile'
import { logout } from './modules/logout'
import { login } from './modules/login'
import { users } from './modules/users'
import { go2rtc } from './modules/go2rtc'
import { ffprobe } from './modules/ffprobe'
import { keyframeAnalysis } from './modules/keyframeAnalysis'
import { reolink } from './modules/reolink'
import { onvif } from './modules/onvif'
import { cameras } from './modules/cameras'
import { camera } from './modules/camera'
import { chat } from './modules/chat'
import { vlm } from './modules/vlm'
import { faces } from './modules/faces'
import { lpr } from './modules/lpr'
import { reindex } from './modules/reindex'
import { audio } from './modules/audio'
import { classification } from './modules/classification'
import { review } from './modules/review'
import { reviewIds } from './modules/reviewIds'
import { reviews } from './modules/reviews'
import { root } from './modules/root'
import { config } from './modules/config'
import { version } from './modules/version'
import { stats } from './modules/stats'
import { metrics } from './modules/metrics'
import { genai } from './modules/genai'
import { profiles } from './modules/profiles'
import { ffmpeg } from './modules/ffmpeg'
import { vainfo } from './modules/vainfo'
import { nvinfo } from './modules/nvinfo'
import { logs } from './modules/logs'
import { restart } from './modules/restart'
import { media } from './modules/media'
import { labels } from './modules/labels'
import { subLabels } from './modules/subLabels'
import { categorizedObjectNames } from './modules/categorizedObjectNames'
import { audioLabels } from './modules/audioLabels'
import { plus } from './modules/plus'
import { recognizedLicensePlates } from './modules/recognizedLicensePlates'
import { timeline } from './modules/timeline'
import { preview } from './modules/preview'
import { notifications } from './modules/notifications'
import { exports } from './modules/exports'
import { cases } from './modules/cases'
import { jobs } from './modules/jobs'
import { exportModule } from './modules/export'
import { hardware } from './modules/hardware'
import { notices } from './modules/notices'
import { events } from './modules/events'
import { eventIds } from './modules/eventIds'
import { description } from './modules/description'
import { trigger } from './modules/trigger'
import { triggers } from './modules/triggers'
import { ptz } from './modules/ptz'
import { latestExtension } from './modules/latestExtension'
import { recordings } from './modules/recordings'
import { start } from './modules/start'
import { vod } from './modules/vod'
import { gridJpg } from './modules/gridJpg'
import { regionGrid } from './modules/regionGrid'
import { thumbnailJpg } from './modules/thumbnailJpg'
import { bestJpg } from './modules/bestJpg'
import { clipMp4 } from './modules/clipMp4'
import { snapshotJpg } from './modules/snapshotJpg'
import { search } from './modules/search'
import { debugReplay } from './modules/debugReplay'

export const app = new Elysia()
  .use(analytics)
  .use(auth)
  .use(profile)
  .use(logout)
  .use(login)
  .use(users)
  .use(go2rtc)
  .use(ffprobe)
  .use(keyframeAnalysis)
  .use(reolink)
  .use(onvif)
  .use(cameras)
  .use(camera)
  .use(chat)
  .use(vlm)
  .use(faces)
  .use(lpr)
  .use(reindex)
  .use(audio)
  .use(classification)
  .use(review)
  .use(reviewIds)
  .use(reviews)
  .use(root)
  .use(config)
  .use(version)
  .use(stats)
  .use(metrics)
  .use(genai)
  .use(profiles)
  .use(ffmpeg)
  .use(vainfo)
  .use(nvinfo)
  .use(logs)
  .use(restart)
  .use(media)
  .use(labels)
  .use(subLabels)
  .use(categorizedObjectNames)
  .use(audioLabels)
  .use(plus)
  .use(recognizedLicensePlates)
  .use(timeline)
  .use(preview)
  .use(notifications)
  .use(exports)
  .use(cases)
  .use(jobs)
  .use(exportModule)
  .use(hardware)
  .use(notices)
  .use(events)
  .use(eventIds)
  .use(description)
  .use(trigger)
  .use(triggers)
  .use(ptz)
  .use(latestExtension)
  .use(recordings)
  .use(start)
  .use(vod)
  .use(gridJpg)
  .use(regionGrid)
  .use(thumbnailJpg)
  .use(bestJpg)
  .use(clipMp4)
  .use(snapshotJpg)
  .use(search)
  .use(debugReplay)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
