import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FeatureNameSchema,
  FeatureValueSchema,
  GetRecordResponseSchema,
  TargetStoreSchema,
} from '../components'

const t = initTRPC.create()

export const FeatureGroupRouter = t.router({
  deleteFeatureGroupFeatureGroupNameRecordIdentifierValueAsStringEventTime: t.procedure
    .input(
      type({
        FeatureGroupName: type('string')
          .and(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
        'TargetStores?': type(type(TargetStoreSchema).array()).and(type('1 <= unknown[] <= 2')),
        'DeletionMode?': "'SoftDelete' | 'HardDelete'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeatureGroupFeatureGroupNameRecordIdentifierValueAsString: t.procedure
    .input(
      type({
        FeatureGroupName: type('string')
          .and(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        RecordIdentifierValueAsString: type('string')
          .and(/.*/)
          .narrow(
            (data, ctx) => [...data].length <= 358400 || ctx.mustBe('at most 358400 characters'),
          ),
        'FeatureName?': type(type(FeatureNameSchema).array()).and(type('unknown[] >= 1')),
      }),
    )
    .output(GetRecordResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFeatureGroupFeatureGroupName: t.procedure
    .input(
      type({
        FeatureGroupName: type('string')
          .and(/^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
