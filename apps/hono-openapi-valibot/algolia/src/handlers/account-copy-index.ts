import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      sourceIndexName: v.string(),
      destinationAppID: v.string(),
      destinationApiKey: v.string(),
      destinationIndexName: v.string(),
      batchSize: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '1000',
        ),
        v.metadata({ default: 1000 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
