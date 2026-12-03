import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'
import { ErrorTextResponseResponse, SuccessfulDateTimeTextResponseResponse } from '../components'

export const ipTxtHandler = new Hono().get(
  '/ip.txt',
  describeRoute({
    responses: {
      '200': SuccessfulDateTimeTextResponseResponse,
      default: ErrorTextResponseResponse,
    },
    summary:
      'request the current time based on the ip of the request. note: this is a "best guess" obtained from open-source data.',
  }),
  (c) => { throw new Error('Not implemented') },
)
