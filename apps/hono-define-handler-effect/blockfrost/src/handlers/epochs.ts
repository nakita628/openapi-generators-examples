import { Hono } from 'hono'
import {
  getEpochsLatestHandler,
  getEpochsLatestParametersHandler,
  getEpochsNumberHandler,
  getEpochsNumberNextHandler,
  getEpochsNumberPreviousHandler,
  getEpochsNumberStakesHandler,
  getEpochsNumberStakesPoolIdHandler,
  getEpochsNumberBlocksHandler,
  getEpochsNumberBlocksPoolIdHandler,
  getEpochsNumberParametersHandler,
} from '../routes'

export const epochsHandler = new Hono()
  .get(
    '/epochs/latest',
    getEpochsLatestHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/epochs/latest/parameters',
    getEpochsLatestParametersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/epochs/:number',
    getEpochsNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/epochs/:number/next',
    getEpochsNumberNextHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/epochs/:number/previous',
    getEpochsNumberPreviousHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/epochs/:number/stakes',
    getEpochsNumberStakesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/epochs/:number/stakes/:pool_id',
    getEpochsNumberStakesPoolIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/epochs/:number/blocks',
    getEpochsNumberBlocksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/epochs/:number/blocks/:pool_id',
    getEpochsNumberBlocksPoolIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/epochs/:number/parameters',
    getEpochsNumberParametersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
