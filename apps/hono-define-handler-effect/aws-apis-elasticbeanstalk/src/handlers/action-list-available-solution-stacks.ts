import { Hono } from 'hono'
import {
  getActionListAvailableSolutionStacksHandler,
  postActionListAvailableSolutionStacksHandler,
} from '../routes'

export const actionListAvailableSolutionStacksHandler = new Hono()
  .get(
    '/#Action=ListAvailableSolutionStacks',
    getActionListAvailableSolutionStacksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListAvailableSolutionStacks',
    postActionListAvailableSolutionStacksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
