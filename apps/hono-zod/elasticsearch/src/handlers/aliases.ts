import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { IndicesUpdateAliasesActionSchema } from '../components'

export const aliasesHandler = new Hono().post(
  '/_aliases',
  sValidator(
    'query',
    z.object({
      master_timeout: z
        .union([z.string(), z.literal('-1'), z.literal('0')])
        .meta({
          description:
            'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
          },
        })
        .default('30s')
        .exactOptional(),
      timeout: z
        .union([z.string(), z.literal('-1'), z.literal('0')])
        .meta({
          description:
            'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
          },
        })
        .default('30s')
        .exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      actions: z
        .array(IndicesUpdateAliasesActionSchema)
        .meta({ description: 'Actions to perform.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
