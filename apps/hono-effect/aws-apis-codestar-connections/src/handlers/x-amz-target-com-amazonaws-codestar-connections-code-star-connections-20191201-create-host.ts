import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateHostInputSchema } from '../components'

export const xAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateHostHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-target': Schema.Literal(
            'com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost',
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateHostInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
