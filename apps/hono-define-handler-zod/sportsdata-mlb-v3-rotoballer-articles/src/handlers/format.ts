import { Hono } from 'hono'
import {
  getFormatRotoBallerArticlesHandler,
  getFormatRotoBallerArticlesByDateDateHandler,
  getFormatRotoBallerArticlesByPlayerIDPlayeridHandler,
} from '../routes'

export const formatHandler = new Hono()
  .get(
    '/:format/RotoBallerArticles',
    getFormatRotoBallerArticlesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/RotoBallerArticlesByDate/:date',
    getFormatRotoBallerArticlesByDateDateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/RotoBallerArticlesByPlayerID/:playerid',
    getFormatRotoBallerArticlesByPlayerIDPlayeridHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
