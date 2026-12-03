import { Hono } from 'hono'
import {
  getJournalsHandler,
  getJournalsJournalIDHandler,
  getJournalsJournalNumberHandler,
} from '../routes'

export const journalsHandler = new Hono()
  .get(
    '/Journals',
    getJournalsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Journals/:JournalID',
    getJournalsJournalIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Journals/:JournalNumber',
    getJournalsJournalNumberHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
