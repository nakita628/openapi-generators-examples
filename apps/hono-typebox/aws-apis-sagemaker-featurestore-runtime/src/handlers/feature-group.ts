import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TargetStoreSchema, FeatureNameSchema, FeatureValueSchema } from '../components'

export const featureGroupHandler = new Hono()
  .delete(
    '/FeatureGroup/:FeatureGroupName#RecordIdentifierValueAsString&EventTime',
    tbValidator(
      'param',
      Type.Object({
        FeatureGroupName: Type.String({
          pattern: '^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}',
          minLength: 1,
          maxLength: 64,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        RecordIdentifierValueAsString: Type.String({ pattern: '.*', maxLength: 358400 }),
        EventTime: Type.String({ pattern: '.*', maxLength: 358400 }),
        TargetStores: Type.Optional(Type.Array(TargetStoreSchema, { minItems: 1, maxItems: 2 })),
        DeletionMode: Type.Optional(
          Type.Union([Type.Literal('SoftDelete'), Type.Literal('HardDelete')]),
        ),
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
  .get(
    '/FeatureGroup/:FeatureGroupName#RecordIdentifierValueAsString',
    tbValidator(
      'param',
      Type.Object({
        FeatureGroupName: Type.String({
          pattern: '^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}',
          minLength: 1,
          maxLength: 64,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        RecordIdentifierValueAsString: Type.String({ pattern: '.*', maxLength: 358400 }),
        FeatureName: Type.Optional(Type.Array(FeatureNameSchema, { minItems: 1 })),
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
  .put(
    '/FeatureGroup/:FeatureGroupName',
    tbValidator(
      'param',
      Type.Object({
        FeatureGroupName: Type.String({
          pattern: '^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}',
          minLength: 1,
          maxLength: 64,
        }),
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
        Record: Type.Array(FeatureValueSchema, {
          minItems: 1,
          description:
            '<p>List of FeatureValues to be inserted. This will be a full over-write. If you only want to update few of the feature values, do the following:</p> <ul> <li> <p>Use <code>GetRecord</code> to retrieve the latest record.</p> </li> <li> <p>Update the record returned from <code>GetRecord</code>. </p> </li> <li> <p>Use <code>PutRecord</code> to update feature values.</p> </li> </ul>',
        }),
        TargetStores: Type.Optional(
          Type.Array(TargetStoreSchema, {
            minItems: 1,
            maxItems: 2,
            description:
              "A list of stores to which you're adding the record. By default, Feature Store adds the record to all of the stores that you're using for the <code>FeatureGroup</code>.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
