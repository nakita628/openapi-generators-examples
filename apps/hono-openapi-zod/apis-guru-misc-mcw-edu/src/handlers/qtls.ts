import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { MappedQTLSchema, QTLSchema } from '../components'

export const qtlsHandler = new Hono()
  .get(
    '/qtls/mapped/:chr/:start/:stop/:mapKey',
    describeRoute({
      operationId: 'getMappedQTLByPositionUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.array(MappedQTLSchema)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list QTL for given position and assembly map',
      tags: ['QTL'],
    }),
    validator(
      'param',
      z.object({
        chr: z.string(),
        start: z.coerce.bigint().pipe(z.int64()),
        stop: z.coerce.bigint().pipe(z.int64()),
        mapKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/qtls/:chr/:start/:stop/:mapKey',
    describeRoute({
      operationId: 'getQtlListByPositionUsingGET',
      responses: {
        '200': { content: { '*/*': { schema: resolver(z.array(QTLSchema)) } }, description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list QTL for given position and assembly map',
      tags: ['QTL'],
    }),
    validator(
      'param',
      z.object({
        chr: z.string(),
        start: z.coerce.bigint().pipe(z.int64()),
        stop: z.coerce.bigint().pipe(z.int64()),
        mapKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/qtls/:rgdId',
    describeRoute({
      operationId: 'getQTLByRgdIdUsingGET',
      responses: {
        '200': { content: { '*/*': { schema: resolver(QTLSchema) } }, description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a QTL for provided RGD ID',
      tags: ['QTL'],
    }),
    validator(
      'param',
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
