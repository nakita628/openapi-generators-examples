import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ConnectProtocolVersionSchema,
  MetastoreV1QueryMetadataLabelsRequestSchema,
  MetastoreV1QueryMetadataRequestSchema,
} from '../components'

export const metastoreV1MetadataQueryServiceHandler = new Hono()
  .post(
    '/metastore.v1.MetadataQueryService/QueryMetadata',
    tbValidator(
      'header',
      Type.Object({
        'connect-protocol-version': ConnectProtocolVersionSchema,
        'connect-timeout-ms': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', MetastoreV1QueryMetadataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metastore.v1.MetadataQueryService/QueryMetadataLabels',
    tbValidator(
      'header',
      Type.Object({
        'connect-protocol-version': ConnectProtocolVersionSchema,
        'connect-timeout-ms': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', MetastoreV1QueryMetadataLabelsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
