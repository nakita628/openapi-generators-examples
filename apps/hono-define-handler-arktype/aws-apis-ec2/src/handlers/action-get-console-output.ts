import { Hono } from 'hono'
import { getActionGetConsoleOutputHandler, postActionGetConsoleOutputHandler } from '../routes'

export const actionGetConsoleOutputHandler = new Hono()
  .get(
    '/#Action=GetConsoleOutput',
    getActionGetConsoleOutputHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetConsoleOutput',
    postActionGetConsoleOutputHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
