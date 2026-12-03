import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  IndexNotFoundResponse,
  IndexInSameAppResponse,
  IndexAlreadyExistsResponse,
} from '../components'

export const accountCopyIndexHandler = new Hono().get(
  '/accountCopyIndex',
  describeRoute({
    tags: ['search'],
    operationId: 'accountCopyIndex',
    summary:
      'Copies the given `sourceIndexName` records, rules and synonyms to an other Algolia application for the given `destinationIndexName`',
    description:
      'Copies the given `sourceIndexName` records, rules and synonyms to an other Algolia application for the given `destinationIndexName`.\n',
    responses: {
      '400': IndexInSameAppResponse,
      '403': IndexAlreadyExistsResponse,
      '404': IndexNotFoundResponse,
    },
  }),
  validator(
    'query',
    type({
      sourceIndexName: 'string',
      destinationAppID: 'string',
      destinationApiKey: 'string',
      destinationIndexName: 'string',
      'batchSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
