import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TargetStoreSchema, FeatureNameSchema, FeatureValueSchema } from '../components'

export const featureGroupHandler = new Hono()
  .delete(
    '/FeatureGroup/:FeatureGroupName#RecordIdentifierValueAsString&EventTime',
    sValidator(
      'param',
      v.object({
        FeatureGroupName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        RecordIdentifierValueAsString: v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(358400)),
        EventTime: v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(358400)),
        TargetStores: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TargetStoreSchema),
            v.minLength(1),
            v.maxLength(2),
          ),
        ),
        DeletionMode: v.optional(v.picklist(['SoftDelete', 'HardDelete'])),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FeatureGroup/:FeatureGroupName#RecordIdentifierValueAsString',
    sValidator(
      'param',
      v.object({
        FeatureGroupName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        RecordIdentifierValueAsString: v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(358400)),
        FeatureName: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(FeatureNameSchema),
            v.minLength(1),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/FeatureGroup/:FeatureGroupName',
    sValidator(
      'param',
      v.object({
        FeatureGroupName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Record: v.pipe(
          v.pipe(v.array(FeatureValueSchema), v.minLength(1)),
          v.description(
            '<p>List of FeatureValues to be inserted. This will be a full over-write. If you only want to update few of the feature values, do the following:</p> <ul> <li> <p>Use <code>GetRecord</code> to retrieve the latest record.</p> </li> <li> <p>Update the record returned from <code>GetRecord</code>. </p> </li> <li> <p>Use <code>PutRecord</code> to update feature values.</p> </li> </ul>',
          ),
        ),
        TargetStores: v.optional(
          v.pipe(
            v.pipe(v.array(TargetStoreSchema), v.minLength(1), v.maxLength(2)),
            v.description(
              "A list of stores to which you're adding the record. By default, Feature Store adds the record to all of the stores that you're using for the <code>FeatureGroup</code>.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
