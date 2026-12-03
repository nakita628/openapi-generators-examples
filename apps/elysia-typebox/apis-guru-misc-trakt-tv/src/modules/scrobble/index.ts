import { Elysia, t } from 'elysia'
import { ScrobbleModel } from './model'

export const scrobble = new Elysia()
  .post('/scrobble/pause', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ScrobbleModel.PauseWatchingInAMediaCenterHeaders,
    body: ScrobbleModel.PauseWatchingInAMediaCenterBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['Scrobble'],
      summary: 'Pause watching in a media center',
      description:
        '#### &#128274; OAuth Required\n\nUse this method when the video is paused. The playback progress will be saved and [**/sync/playback**](/reference/sync/playback/) can be used to resume the video from this exact position. Unpause a video by calling the [**/scrobble/start**](/reference/scrobble/start/) method again.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| item <span style="color:red;">*</a> | object | `movie` or `episode` object. (see examples &#8594;) |\n| `progress` <span style="color:red;">*</a> | float | Progress percentage between 0 and 100. |\n| `app_version` | string | Version number of the app. |\n| `app_date` | string | Build date of the app. |',
      operationId: 'Pause watching in a media center',
      security: [{ oauth2: [] }],
    },
  })
  .post('/scrobble/start', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ScrobbleModel.StartWatchingInAMediaCenterHeaders,
    body: ScrobbleModel.StartWatchingInAMediaCenterBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['Scrobble'],
      summary: 'Start watching in a media center',
      description:
        '#### &#128274; OAuth Required\n\nUse this method when the video initially starts playing or is unpaused. This will remove any playback progress if it exists.\n\n**Note:** A watching status will auto expire after the remaining runtime has elapsed. There is no need to call this method again while continuing to watch the same item.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| item <span style="color:red;">*</a> | object | `movie` or `episode` object. (see examples &#8594;) |\n| `progress` <span style="color:red;">*</a> | float | Progress percentage between 0 and 100. |\n| `app_version` | string | Version number of the app. |\n| `app_date` | string | Build date of the app. |',
      operationId: 'Start watching in a media center',
      security: [{ oauth2: [] }, { oauth2: [] }, { oauth2: [] }, { oauth2: [] }],
    },
  })
  .post('/scrobble/stop', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ScrobbleModel.StopOrFinishWatchingInAMediaCenterHeaders,
    body: ScrobbleModel.StopOrFinishWatchingInAMediaCenterBody,
    response: { 201: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Scrobble'],
      summary: 'Stop or finish watching in a media center',
      description:
        '#### &#128274; OAuth Required\n\nUse this method when the video is stopped or finishes playing on its own. If the progress is above 80%, the video will be scrobbled and the `action` will be set to **scrobble**. A unique history `id` (64-bit integer) will be returned and can be used to reference this `scrobble` directly.\n\nIf the progress is less than 80%, it will be treated as a *pause* and the `action` will be set to **pause**. The playback progress will be saved and [**/sync/playback**](/reference/sync/playback/) can be used to resume the video from this exact position.\n\n**Note:** If you prefer to use a threshold higher than 80%, you should use [**/scrobble/pause**](/reference/scrobble/pause/) yourself so it doesn\'t create duplicate scrobbles.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| item <span style="color:red;">*</a> | object | `movie` or `episode` object. (see examples &#8594;) |\n| `progress` <span style="color:red;">*</a> | flloat | Progress percentage between 0 and 100. |\n| `app_version` | string | Version number of the app. |\n| `app_date` | string | Build date of the app. |\n\n**Note:** If the same item was just scrobbled, a `409` HTTP status code will returned to avoid scrobbling a duplicate. The response will contain a `watched_at` timestamp when the item was last scrobbled and a `expires_at` timestamp when the item can be scrobbled again.',
      operationId: 'Stop or finish watching in a media center',
      security: [{ oauth2: [] }, { oauth2: [] }, { oauth2: [] }, { oauth2: [] }, { oauth2: [] }],
    },
  })
