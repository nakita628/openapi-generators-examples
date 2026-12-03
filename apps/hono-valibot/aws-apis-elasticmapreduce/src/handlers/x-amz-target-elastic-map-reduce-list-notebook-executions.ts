import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListNotebookExecutionsInputSchema } from '../components'

export const xAmzTargetElasticMapReduceListNotebookExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions',
  sValidator('query', v.partial(v.object({ Marker: v.string() }))),
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ElasticMapReduce.ListNotebookExecutions'),
    }),
  ),
  sValidator('json', ListNotebookExecutionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
