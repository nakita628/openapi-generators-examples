import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.String.check(
                  Schema.isPattern(/^[0-9a-fA-F]*$/),
                  Schema.makeFilter((input) => [...input].length === 64, {
                    expected: 'a string of 64 characters',
                  }),
                ).annotate({
                  jsonSchemaExamples: [
                    'd1662b24fa9fe985fc2dce47455df399cb2e31e1e1819339e885801cc3578908',
                  ],
                }),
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
