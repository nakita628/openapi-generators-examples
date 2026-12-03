import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const changesHandler = new Hono()
  .get(
    '/changes',
    describeRoute({
      deprecated: false,
      description:
        'Whenever Orthanc receives a new DICOM instance, this event is recorded in the so-called _Changes Log_. This enables remote scripts to react to the arrival of new DICOM resources. A typical application is auto-routing, where an external script waits for a new DICOM instance to arrive into Orthanc, then forward this instance to another modality.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'Changes?': type(type({})).array().describe('The individual changes'),
                  'Done?': type('boolean').describe(
                    'Whether the last reported change is the last of the full history',
                  ),
                  'Last?': type('number').describe(
                    'The index of the last reported change, can be used for the `since` argument in subsequent calls to this route',
                  ),
                }).describe('The list of changes'),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'List changes',
      tags: ['Tracking changes'],
    }),
    validator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'since?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/changes',
    describeRoute({
      deprecated: false,
      description: 'Clear the full history stored in the changes log',
      responses: { '200': { description: '' } },
      summary: 'Clear changes',
      tags: ['Tracking changes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
