import { Hono } from 'hono'
import {
  albumsHandler,
  artistsHandler,
  audioHandler,
  authHandler,
  backupHandler,
  brandingHandler,
  channelsHandler,
  clientLogHandler,
  collectionsHandler,
  devicesHandler,
  displayPreferencesHandler,
  environmentHandler,
  fallbackFontHandler,
  genresHandler,
  getUtcTimeHandler,
  itemsHandler,
  librariesHandler,
  libraryHandler,
  liveStreamsHandler,
  liveTvHandler,
  localizationHandler,
  mediaSegmentsHandler,
  moviesHandler,
  musicGenresHandler,
  packagesHandler,
  personsHandler,
  playbackHandler,
  playlistsHandler,
  pluginsHandler,
  providersHandler,
  quickConnectHandler,
  repositoriesHandler,
  scheduledTasksHandler,
  searchHandler,
  sessionsHandler,
  showsHandler,
  songsHandler,
  startupHandler,
  studiosHandler,
  syncPlayHandler,
  systemHandler,
  trailersHandler,
  userFavoriteItemsHandler,
  userImageHandler,
  userItemsHandler,
  userPlayedItemsHandler,
  userViewsHandler,
  usersHandler,
  videosHandler,
  webHandler,
  yearsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', albumsHandler)
  .route('/', artistsHandler)
  .route('/', audioHandler)
  .route('/', authHandler)
  .route('/', backupHandler)
  .route('/', brandingHandler)
  .route('/', channelsHandler)
  .route('/', clientLogHandler)
  .route('/', collectionsHandler)
  .route('/', devicesHandler)
  .route('/', displayPreferencesHandler)
  .route('/', environmentHandler)
  .route('/', fallbackFontHandler)
  .route('/', genresHandler)
  .route('/', getUtcTimeHandler)
  .route('/', itemsHandler)
  .route('/', librariesHandler)
  .route('/', libraryHandler)
  .route('/', liveStreamsHandler)
  .route('/', liveTvHandler)
  .route('/', localizationHandler)
  .route('/', mediaSegmentsHandler)
  .route('/', moviesHandler)
  .route('/', musicGenresHandler)
  .route('/', packagesHandler)
  .route('/', personsHandler)
  .route('/', playbackHandler)
  .route('/', playlistsHandler)
  .route('/', pluginsHandler)
  .route('/', providersHandler)
  .route('/', quickConnectHandler)
  .route('/', repositoriesHandler)
  .route('/', scheduledTasksHandler)
  .route('/', searchHandler)
  .route('/', sessionsHandler)
  .route('/', showsHandler)
  .route('/', songsHandler)
  .route('/', startupHandler)
  .route('/', studiosHandler)
  .route('/', syncPlayHandler)
  .route('/', systemHandler)
  .route('/', trailersHandler)
  .route('/', userFavoriteItemsHandler)
  .route('/', userImageHandler)
  .route('/', userItemsHandler)
  .route('/', userPlayedItemsHandler)
  .route('/', userViewsHandler)
  .route('/', usersHandler)
  .route('/', videosHandler)
  .route('/', webHandler)
  .route('/', yearsHandler)

export default app
