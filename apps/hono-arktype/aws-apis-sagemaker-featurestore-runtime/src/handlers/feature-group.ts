import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TargetStoreSchema, FeatureNameSchema, FeatureValueSchema } from '../components'

export const featureGroupHandler = new Hono()
  .delete(
    '/FeatureGroup/:FeatureGroupName#RecordIdentifierValueAsString&EventTime',
    sValidator(
      'param',
      type({
        FeatureGroupName: type('string')
          .and(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        RecordIdentifierValueAsString: type('string')
          .and(/.*/)
          .narrow(
            (data, ctx) => [...data].length <= 358400 || ctx.mustBe('at most 358400 characters'),
          ),
        EventTime: type('string')
          .and(/.*/)
          .narrow(
            (data, ctx) => [...data].length <= 358400 || ctx.mustBe('at most 358400 characters'),
          ),
        'TargetStores?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TargetStoreSchema).array()).and(type('1 <= unknown[] <= 2')),
        ),
        'DeletionMode?': "'SoftDelete' | 'HardDelete'",
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FeatureGroup/:FeatureGroupName#RecordIdentifierValueAsString',
    sValidator(
      'param',
      type({
        FeatureGroupName: type('string')
          .and(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        RecordIdentifierValueAsString: type('string')
          .and(/.*/)
          .narrow(
            (data, ctx) => [...data].length <= 358400 || ctx.mustBe('at most 358400 characters'),
          ),
        'FeatureName?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(FeatureNameSchema).array()).and(type('unknown[] >= 1')),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/FeatureGroup/:FeatureGroupName',
    sValidator(
      'param',
      type({
        FeatureGroupName: type('string')
          .and(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        Record: type(type(FeatureValueSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            '<p>List of FeatureValues to be inserted. This will be a full over-write. If you only want to update few of the feature values, do the following:</p> <ul> <li> <p>Use <code>GetRecord</code> to retrieve the latest record.</p> </li> <li> <p>Update the record returned from <code>GetRecord</code>. </p> </li> <li> <p>Use <code>PutRecord</code> to update feature values.</p> </li> </ul>',
          ),
        'TargetStores?': type(type(TargetStoreSchema).array())
          .and(type('1 <= unknown[] <= 2'))
          .describe(
            "A list of stores to which you're adding the record. By default, Feature Store adds the record to all of the stores that you're using for the <code>FeatureGroup</code>.",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
