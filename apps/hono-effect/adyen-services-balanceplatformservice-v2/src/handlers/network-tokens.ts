import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UpdateNetworkTokenRequestSchema } from '../components'

export const networkTokensHandler = new Hono()
  .get(
    '/networkTokens/:networkTokenId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ networkTokenId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/networkTokens/:networkTokenId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ networkTokenId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateNetworkTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
