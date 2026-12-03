import { Hono } from 'hono'
import {
  analyticsHandler,
  authorizationHandler,
  bitsHandler,
  channelPointsHandler,
  channelsHandler,
  charityHandler,
  chatHandler,
  clipsHandler,
  contentClassificationLabelsHandler,
  entitlementsHandler,
  eventsubHandler,
  extensionsHandler,
  gamesHandler,
  goalsHandler,
  guestStarHandler,
  hypetrainHandler,
  moderationHandler,
  pollsHandler,
  predictionsHandler,
  raidsHandler,
  scheduleHandler,
  searchHandler,
  sharedChatHandler,
  streamsHandler,
  subscriptionsHandler,
  tagsHandler,
  teamsHandler,
  usersHandler,
  videosHandler,
  whispersHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', analyticsHandler)
  .route('/', authorizationHandler)
  .route('/', bitsHandler)
  .route('/', channelPointsHandler)
  .route('/', channelsHandler)
  .route('/', charityHandler)
  .route('/', chatHandler)
  .route('/', clipsHandler)
  .route('/', contentClassificationLabelsHandler)
  .route('/', entitlementsHandler)
  .route('/', eventsubHandler)
  .route('/', extensionsHandler)
  .route('/', gamesHandler)
  .route('/', goalsHandler)
  .route('/', guestStarHandler)
  .route('/', hypetrainHandler)
  .route('/', moderationHandler)
  .route('/', pollsHandler)
  .route('/', predictionsHandler)
  .route('/', raidsHandler)
  .route('/', scheduleHandler)
  .route('/', searchHandler)
  .route('/', sharedChatHandler)
  .route('/', streamsHandler)
  .route('/', subscriptionsHandler)
  .route('/', tagsHandler)
  .route('/', teamsHandler)
  .route('/', usersHandler)
  .route('/', videosHandler)
  .route('/', whispersHandler)

export default app
