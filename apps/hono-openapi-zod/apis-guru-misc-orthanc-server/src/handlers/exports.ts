import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const exportsHandler = new Hono()
  .get(
    '/exports',
    describeRoute({
      deprecated: false,
      description:
        'For medical traceability, Orthanc can be configured to store a log of all the resources that have been exported to remote modalities. In auto-routing scenarios, it is important to prevent this log to grow indefinitely as incoming instances are routed. You can either disable this logging by setting the option `LogExportedResources` to `false` in the configuration file, or periodically clear this log by `DELETE`-ing this URI. This route might be removed in future versions of Orthanc.',
      responses: {
        '200': {
          content: {
            'application/json': { examples: {}, schema: { description: 'The list of exports' } },
          },
          description: '',
        },
      },
      summary: 'List exports',
      tags: ['Tracking changes'],
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/exports',
    describeRoute({
      deprecated: false,
      description: 'Clear the full history stored in the exports log',
      responses: { '200': { description: '' } },
      summary: 'Clear exports',
      tags: ['Tracking changes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
