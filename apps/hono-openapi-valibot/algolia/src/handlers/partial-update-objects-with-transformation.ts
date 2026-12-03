import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(v.array(WatchResponseSchema)) } },
      },
      '400': IndexNotFoundResponse,
    },
  }),
  validator(
    'query',
    v.object({
      indexName: v.string(),
      objects: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.object({})),
      ),
      createIfNotExists: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      waitForTasks: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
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
      requestOptions: v.optional(v.object({})),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
