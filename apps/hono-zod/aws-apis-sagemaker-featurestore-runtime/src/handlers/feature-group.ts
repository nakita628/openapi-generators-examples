import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TargetStoreSchema, FeatureNameSchema, FeatureValueSchema } from '../components'

export const featureGroupHandler = new Hono()
  .delete(
    '/FeatureGroup/:FeatureGroupName#RecordIdentifierValueAsString&EventTime',
    sValidator(
      'param',
      z.object({
        FeatureGroupName: z
          .string()
          .regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
      'query',
      z.object({
        RecordIdentifierValueAsString: z.string().regex(/.*/).max(358400),
        EventTime: z.string().regex(/.*/).max(358400),
        TargetStores: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TargetStoreSchema).min(1).max(2),
          )
          .exactOptional(),
        DeletionMode: z.enum(['SoftDelete', 'HardDelete']).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FeatureGroup/:FeatureGroupName#RecordIdentifierValueAsString',
    sValidator(
      'param',
      z.object({
        FeatureGroupName: z
          .string()
          .regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
      'query',
      z.object({
        RecordIdentifierValueAsString: z.string().regex(/.*/).max(358400),
        FeatureName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(FeatureNameSchema).min(1),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/FeatureGroup/:FeatureGroupName',
    sValidator(
      'param',
      z.object({
        FeatureGroupName: z
          .string()
          .regex(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Record: z
          .array(FeatureValueSchema)
          .min(1)
          .meta({
            description:
              '<p>List of FeatureValues to be inserted. This will be a full over-write. If you only want to update few of the feature values, do the following:</p> <ul> <li> <p>Use <code>GetRecord</code> to retrieve the latest record.</p> </li> <li> <p>Update the record returned from <code>GetRecord</code>. </p> </li> <li> <p>Use <code>PutRecord</code> to update feature values.</p> </li> </ul>',
          }),
        TargetStores: z
          .array(TargetStoreSchema)
          .min(1)
          .max(2)
          .meta({
            description:
              "A list of stores to which you're adding the record. By default, Feature Store adds the record to all of the stores that you're using for the <code>FeatureGroup</code>.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
