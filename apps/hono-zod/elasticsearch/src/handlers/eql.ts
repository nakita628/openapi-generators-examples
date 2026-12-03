import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TypesIdSchema } from '../components'

export const eqlHandler = new Hono()
  .get(
    '/_eql/search/:id',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        keep_alive: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('5d')
          .exactOptional(),
        wait_for_completion_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/_eql/search/:id', sValidator('param', z.object({ id: TypesIdSchema })), (c) => { throw new Error('Not implemented') })
  .get('/_eql/search/status/:id', sValidator('param', z.object({ id: TypesIdSchema })), (c) => { throw new Error('Not implemented') })
