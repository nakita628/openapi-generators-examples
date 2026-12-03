import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequestSchema,
  GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequestSchema,
  GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequestSchema,
  GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequestSchema,
} from '../components'

export const v1p1beta1Handler = new Hono()
  .post(
    '/v1p1beta1/files:annotate',
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1p1beta1/files:asyncBatchAnnotate',
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1p1beta1/images:annotate',
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1p1beta1/images:asyncBatchAnnotate',
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1p1beta1/:parent/files:annotate',
    tbValidator('param', Type.Object({ parent: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1p1beta1/:parent/files:asyncBatchAnnotate',
    tbValidator('param', Type.Object({ parent: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1p1beta1/:parent/images:annotate',
    tbValidator('param', Type.Object({ parent: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1p1beta1/:parent/images:asyncBatchAnnotate',
    tbValidator('param', Type.Object({ parent: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
