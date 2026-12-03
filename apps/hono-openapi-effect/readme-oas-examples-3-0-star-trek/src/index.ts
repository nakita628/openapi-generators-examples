import { Hono } from 'hono'
import {
  animalHandler,
  astronomicalObjectHandler,
  bookHandler,
  bookCollectionHandler,
  bookSeriesHandler,
  characterHandler,
  comicCollectionHandler,
  comicSeriesHandler,
  comicStripHandler,
  comicsHandler,
  companyHandler,
  conflictHandler,
  elementHandler,
  episodeHandler,
  foodHandler,
  literatureHandler,
  locationHandler,
  magazineHandler,
  magazineSeriesHandler,
  materialHandler,
  medicalConditionHandler,
  movieHandler,
  occupationHandler,
  organizationHandler,
  performerHandler,
  seasonHandler,
  seriesHandler,
  soundtrackHandler,
  spacecraftHandler,
  spacecraftClassHandler,
  speciesHandler,
  staffHandler,
  technologyHandler,
  titleHandler,
  tradingCardHandler,
  tradingCardDeckHandler,
  tradingCardSetHandler,
  videoGameHandler,
  videoReleaseHandler,
  weaponHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', animalHandler)
  .route('/', astronomicalObjectHandler)
  .route('/', bookHandler)
  .route('/', bookCollectionHandler)
  .route('/', bookSeriesHandler)
  .route('/', characterHandler)
  .route('/', comicCollectionHandler)
  .route('/', comicSeriesHandler)
  .route('/', comicStripHandler)
  .route('/', comicsHandler)
  .route('/', companyHandler)
  .route('/', conflictHandler)
  .route('/', elementHandler)
  .route('/', episodeHandler)
  .route('/', foodHandler)
  .route('/', literatureHandler)
  .route('/', locationHandler)
  .route('/', magazineHandler)
  .route('/', magazineSeriesHandler)
  .route('/', materialHandler)
  .route('/', medicalConditionHandler)
  .route('/', movieHandler)
  .route('/', occupationHandler)
  .route('/', organizationHandler)
  .route('/', performerHandler)
  .route('/', seasonHandler)
  .route('/', seriesHandler)
  .route('/', soundtrackHandler)
  .route('/', spacecraftHandler)
  .route('/', spacecraftClassHandler)
  .route('/', speciesHandler)
  .route('/', staffHandler)
  .route('/', technologyHandler)
  .route('/', titleHandler)
  .route('/', tradingCardHandler)
  .route('/', tradingCardDeckHandler)
  .route('/', tradingCardSetHandler)
  .route('/', videoGameHandler)
  .route('/', videoReleaseHandler)
  .route('/', weaponHandler)

export default app
