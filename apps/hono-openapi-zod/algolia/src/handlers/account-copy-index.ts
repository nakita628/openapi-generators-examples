import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      sourceIndexName: z.string(),
      destinationAppID: z.string(),
      destinationApiKey: z.string(),
      destinationIndexName: z.string(),
      batchSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1000)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
