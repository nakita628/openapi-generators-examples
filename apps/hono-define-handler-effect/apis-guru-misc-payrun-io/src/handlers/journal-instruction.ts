import { Hono } from 'hono'
import {
  getJournalInstructionJournalInstructionIdHandler,
  putJournalInstructionJournalInstructionIdHandler,
  deleteJournalInstructionJournalInstructionIdHandler,
} from '../routes'

export const journalInstructionHandler = new Hono()
  .get(
    '/JournalInstruction/:JournalInstructionId',
    getJournalInstructionJournalInstructionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/JournalInstruction/:JournalInstructionId',
    putJournalInstructionJournalInstructionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/JournalInstruction/:JournalInstructionId',
    deleteJournalInstructionJournalInstructionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
