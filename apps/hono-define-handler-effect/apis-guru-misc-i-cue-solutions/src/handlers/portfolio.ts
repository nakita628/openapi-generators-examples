import { Hono } from 'hono'
import {
  postPortfolioHandler,
  postPortfolioAbcHandler,
  postPortfolioFileToPortfolioHandler,
  postPortfolioForecastPerformanceRewindHandler,
  postPortfolioXyzHandler,
} from '../routes'

export const portfolioHandler = new Hono()
  .post(
    '/portfolio',
    postPortfolioHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/abc',
    postPortfolioAbcHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/file-to-portfolio',
    postPortfolioFileToPortfolioHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/forecast-performance-rewind',
    postPortfolioForecastPerformanceRewindHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolio/xyz',
    postPortfolioXyzHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
