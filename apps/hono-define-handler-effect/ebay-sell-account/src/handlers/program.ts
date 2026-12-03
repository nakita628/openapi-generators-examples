import { Hono } from 'hono'
import {
  getProgramGetOptedInProgramsHandler,
  postProgramOptInHandler,
  postProgramOptOutHandler,
} from '../routes'

export const programHandler = new Hono()
  .get(
    '/program/get_opted_in_programs',
    getProgramGetOptedInProgramsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/program/opt_in',
    postProgramOptInHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/program/opt_out',
    postProgramOptOutHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
