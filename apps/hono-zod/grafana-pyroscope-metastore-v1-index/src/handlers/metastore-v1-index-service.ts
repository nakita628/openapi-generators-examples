import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  MetastoreV1AddBlockRequestSchema,
  MetastoreV1GetBlockMetadataRequestSchema,
} from '../components'

export const metastoreV1IndexServiceHandler = new Hono()
  .post(
    '/metastore.v1.IndexService/AddBlock',
    sValidator(
      'header',
      z.object({
        'connect-protocol-version': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.literal(1),
          )
          .meta({ description: 'Define the version of the Connect protocol' }),
        'connect-timeout-ms': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Define the timeout, in ms' })
          .exactOptional(),
      }),
    ),
    sValidator('json', MetastoreV1AddBlockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metastore.v1.IndexService/GetBlockMetadata',
    sValidator(
      'header',
      z.object({
        'connect-protocol-version': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.literal(1),
          )
          .meta({ description: 'Define the version of the Connect protocol' }),
        'connect-timeout-ms': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Define the timeout, in ms' })
          .exactOptional(),
      }),
    ),
    sValidator('json', MetastoreV1GetBlockMetadataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
