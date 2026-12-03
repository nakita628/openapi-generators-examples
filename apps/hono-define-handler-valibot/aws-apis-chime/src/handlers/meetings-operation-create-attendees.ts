import { Hono } from 'hono'
import { postMeetingsOperationCreateAttendeesHandler } from '../routes'

export const meetingsOperationCreateAttendeesHandler = new Hono().post(
  '/meetings#operation=create-attendees',
  postMeetingsOperationCreateAttendeesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
