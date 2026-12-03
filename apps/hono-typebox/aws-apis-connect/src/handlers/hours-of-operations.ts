import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagValueSchema, HoursOfOperationConfigSchema } from '../components'

export const hoursOfOperationsHandler = new Hono()
  .put(
    '/hours-of-operations/:InstanceId',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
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
    tbValidator(
      'json',
      Type.Object({
        Name: Type.String({
          minLength: 1,
          maxLength: 127,
          description: 'The name of the hours of operation.',
        }),
        Description: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 250,
            description: 'The description of the hours of operation.',
          }),
        ),
        TimeZone: Type.String({ description: 'The time zone of the hours of operation.' }),
        Config: Type.Array(HoursOfOperationConfigSchema, {
          minItems: 0,
          maxItems: 100,
          description:
            'Configuration information for the hours of operation: day, start time, and end time.',
        }),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 50,
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hours-of-operations/:InstanceId/:HoursOfOperationId',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        HoursOfOperationId: Type.String(),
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
    '/hours-of-operations/:InstanceId/:HoursOfOperationId',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        HoursOfOperationId: Type.String(),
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
    tbValidator(
      'json',
      Type.Object({
        Name: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 127,
            description: 'The name of the hours of operation.',
          }),
        ),
        Description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 250,
            description: 'The description of the hours of operation.',
          }),
        ),
        TimeZone: Type.Optional(
          Type.String({ description: 'The time zone of the hours of operation.' }),
        ),
        Config: Type.Optional(
          Type.Array(HoursOfOperationConfigSchema, {
            minItems: 0,
            maxItems: 100,
            description: 'Configuration information of the hours of operation.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/hours-of-operations/:InstanceId/:HoursOfOperationId',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        HoursOfOperationId: Type.String(),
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
