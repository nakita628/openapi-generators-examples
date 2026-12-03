import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'
import { SuccessfulListTextResponseResponse } from '../components'

export const timezoneTxtHandler = new Hono().get(
  '/timezone.txt',
  describeRoute({
    responses: { default: SuccessfulListTextResponseResponse },
    summary: 'a listing of all timezones.',
  }),
  (c) => { throw new Error('Not implemented') },
)
