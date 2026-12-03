import { Hono } from 'hono'
import {
  applyYaraRulesHandler,
  cleanHandler,
  emulationOutputHandler,
  generatePartialYaraRulesHandler,
  unpackHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', applyYaraRulesHandler)
  .route('/', cleanHandler)
  .route('/', emulationOutputHandler)
  .route('/', generatePartialYaraRulesHandler)
  .route('/', unpackHandler)

export default app
