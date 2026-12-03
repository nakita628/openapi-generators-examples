import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ForecastPerformanceRequestSchema, PortfolioRequestSchema } from '../components'

export const portfolioHandler = new Hono()
  .post(
    '/portfolio',
    tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
    tbValidator('json', PortfolioRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/abc',
    tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
    tbValidator('json', PortfolioRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/file-to-portfolio',
    tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
    tbValidator('form', Type.Object({ File: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/forecast-performance-rewind',
    tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
    tbValidator('json', ForecastPerformanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/xyz',
    tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
    tbValidator('json', PortfolioRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
