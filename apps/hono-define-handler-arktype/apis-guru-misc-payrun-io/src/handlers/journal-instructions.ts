import { Hono } from 'hono'
import { getJournalInstructionsHandler, postJournalInstructionsHandler } from '../routes'

export const journalInstructionsHandler = new Hono()
  .get(
    '/JournalInstructions',
    getJournalInstructionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/JournalInstructions',
    postJournalInstructionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
