import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TagSchema,
  MetricStreamFilterSchema,
  MetricStreamStatisticsConfigurationSchema,
} from '../components'

export const actionPutMetricStreamHandler = new Hono()
  .get(
    '/#Action=PutMetricStream',
    tbValidator(
      'query',
      Type.Object({
        Name: Type.String({ minLength: 1, maxLength: 255 }),
        IncludeFilters: Type.Optional(Type.Array(MetricStreamFilterSchema)),
        ExcludeFilters: Type.Optional(Type.Array(MetricStreamFilterSchema)),
        FirehoseArn: Type.String({ minLength: 1, maxLength: 1024 }),
        RoleArn: Type.String({ minLength: 1, maxLength: 1024 }),
        OutputFormat: Type.Union([Type.Literal('json'), Type.Literal('opentelemetry0.7')]),
        Tags: Type.Optional(Type.Array(TagSchema)),
        StatisticsConfigurations: Type.Optional(
          Type.Array(MetricStreamStatisticsConfigurationSchema),
        ),
        IncludeLinkedAccountsMetrics: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        Action: Type.Literal('PutMetricStream'),
        Version: Type.Literal('2010-08-01'),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=PutMetricStream',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('PutMetricStream'), Version: Type.Literal('2010-08-01') }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
