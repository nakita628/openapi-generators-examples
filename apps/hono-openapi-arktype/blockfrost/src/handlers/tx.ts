import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import {
  _400Response,
  _403Response,
  _404Response,
  _418Response,
  _425Response,
  _429Response,
  _500Response,
} from '../components'

export const txHandler = new Hono().post(
  '/tx/submit',
  describeRoute({
    tags: ['Cardano » Transactions'],
    summary: 'Submit a transaction',
    description:
      'Submit an already serialized transaction to the network.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
    responses: {
      '200': {
        description: 'Return the ID of the submitted transaction.',
        content: {
          'application/json': {
            schema: resolver(
              type('string.hex').narrow(
                (data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'),
              ),
            ),
          },
        },
      },
      '400': _400Response,
      '403': _403Response,
      '404': _404Response,
      '418': _418Response,
      '425': _425Response,
      '429': _429Response,
      '500': _500Response,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
