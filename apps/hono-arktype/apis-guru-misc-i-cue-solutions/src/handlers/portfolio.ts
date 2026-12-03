import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ForecastPerformanceRequestSchema, PortfolioRequestSchema } from '../components'

export const portfolioHandler = new Hono()
  .post(
    '/portfolio',
    sValidator('header', type({ 'token?': 'string' })),
    sValidator('json', PortfolioRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/abc',
    sValidator('header', type({ 'token?': 'string' })),
    sValidator('json', PortfolioRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/file-to-portfolio',
    sValidator('header', type({ 'token?': 'string' })),
    sValidator('form', type({ File: 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/forecast-performance-rewind',
    sValidator('header', type({ 'token?': 'string' })),
    sValidator('json', ForecastPerformanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/xyz',
    sValidator('header', type({ 'token?': 'string' })),
    sValidator('json', PortfolioRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
