import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { WatchResponseSchema, IndexNotFoundResponse } from '../components'

export const partialUpdateObjectsWithTransformationHandler = new Hono().post(
  '/partialUpdateObjectsWithTransformation',
  describeRoute({
    tags: ['search'],
    operationId: 'partialUpdateObjectsWithTransformation',
    summary:
      'Save objects to an Algolia index by leveraging the Transformation pipeline setup using the Push connector (https://www.algolia.com/doc/guides/sending-and-managing-data/send-and-update-your-data/connectors/push)',
    description:
      'Helper: Similar to the `partialUpdateObjects` method but requires a Push connector (https://www.algolia.com/doc/guides/sending-and-managing-data/send-and-update-your-data/connectors/push) to be created first, in order to transform records before indexing them to Algolia. The `region` must have been passed to the client instantiation method.\n',
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(type(WatchResponseSchema).array()) } },
      },
      '400': IndexNotFoundResponse,
    },
  }),
  validator(
    'query',
    type({
      indexName: 'string',
      objects: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type({})).array(),
      ),
      'createIfNotExists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'waitForTasks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'batchSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'requestOptions?': type({}),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
