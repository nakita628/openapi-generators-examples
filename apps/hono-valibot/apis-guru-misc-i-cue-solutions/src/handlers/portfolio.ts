import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ForecastPerformanceRequestSchema, PortfolioRequestSchema } from '../components'

export const portfolioHandler = new Hono()
  .post(
    '/portfolio',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    sValidator('json', PortfolioRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/abc',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    sValidator('json', PortfolioRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/file-to-portfolio',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    sValidator('form', v.object({ File: v.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/forecast-performance-rewind',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    sValidator('json', ForecastPerformanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/xyz',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    sValidator('json', PortfolioRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
