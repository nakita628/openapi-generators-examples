import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const _20211115Handler = new Hono().post(
  '/2021-11-15/functions/:FunctionName/response-streaming-invocations',
  sValidator(
    'param',
    z.object({
      FunctionName: z
        .string()
        .regex(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .min(1)
        .max(170),
    }),
  ),
  sValidator(
    'query',
    z.object({
      Qualifier: z
        .string()
        .regex(/(|[a-zA-Z0-9$_-]+)/)
        .min(1)
        .max(128)
        .exactOptional(),
    }),
  ),
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-invocation-type': z.enum(['RequestResponse', 'DryRun']).exactOptional(),
      'x-amz-log-type': z.enum(['None', 'Tail']).exactOptional(),
      'x-amz-client-context': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      Payload: z
        .string()
        .meta({
          description:
            '<p>The JSON that you want to provide to your Lambda function as input.</p> <p>You can enter the JSON directly. For example, <code>--payload \'{ "key": "value" }\'</code>. You can also specify a file path. For example, <code>--payload file://payload.json</code>.</p>',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
