import { Elysia, t } from 'elysia'
import { CheckinModel } from './model'

export const checkin = new Elysia()
  .post('/checkin', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CheckinModel.CheckIntoAnItemHeaders,
    body: CheckinModel.CheckIntoAnItemBody,
    response: { 201: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Checkin'],
      summary: 'Check into an item',
      description:
        '#### &#128274; OAuth Required\n\nCheck into a movie or episode. This should be tied to a user action to manually indicate they are watching something. The item will display as *watching* on the site, then automatically switch to *watched* status once the duration has elapsed. A unique history `id` (64-bit integer) will be returned and can be used to reference this checkin directly.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| item <span style="color:red;">*</a> | object | `movie` or `episode` object. (see examples &#8594;) |\n| `sharing`  | object | Control sharing to any connected social networks. (see below &#8595;) |\n| `message`  | string | Message used for sharing. If not sent, it will use the watching string in the user settings. |\n| `venue_id` | string | Foursquare venue ID. |\n| `venue_name` | string | Foursquare venue name. |\n| `app_version` | string | Version number of the app. |\n| `app_date` | string | Build date of the app. |\n\n#### Sharing\n\nThe `sharing` object is optional and will apply the user\'s settings if not sent. If `sharing` is sent, each key will override the user\'s setting for that social network. Send `true` to post or `false` to not post on the indicated social network. You can see which social networks a user has connected with the [**/users/settings**](/reference/users/settings) method.\n\n| Key | Type |\n|---|---|\n| `twitter` | boolean |\n| `tumblr` | boolean |\n\n**Note:** If a checkin is already in progress, a `409` HTTP status code will returned. The response will contain an `expires_at` timestamp which is when the user can check in again.',
      operationId: 'Check into an item',
      security: [{ oauth2: [] }, { oauth2: [] }, { oauth2: [] }, { oauth2: [] }],
    },
  })
  .delete('/checkin', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: CheckinModel.DeleteAnyActiveCheckinsHeaders,
    response: { 204: t.Void() },
    detail: {
      tags: ['Checkin'],
      summary: 'Delete any active checkins',
      description:
        '#### &#128274; OAuth Required\n\nRemoves any active checkins, no need to provide a specific item.',
      operationId: 'Delete any active checkins',
      security: [{ oauth2: [] }],
    },
  })
