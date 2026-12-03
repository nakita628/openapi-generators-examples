import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttractionSchema,
  ChangeSchema,
  EntitlementSchema,
  EventSchema,
  ExtensionDataSchema,
  LicensingInformationSchema,
  SourceSchema,
  VenueSchema,
} from '../components'

const t = initTRPC.create()

export const publishRouter = t.router({
  postPublishV2Attractions: t.procedure.input(AttractionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPublishV2AttractionsId: t.procedure
    .input(
      type({
        id: 'string',
        changes: type(ChangeSchema)
          .array()
          .describe('List of changes to apply to the related entity'),
        relatedEntityId: type('string').describe(
          'Id of the entity to apply the augmentation data.',
        ),
        relatedEntityType: type("'event' | 'attraction' | 'venue'").describe(
          'The type of the entity to apply the augmentation data.',
        ),
        'score?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            'The confidence (%) level of the accuracy of this augmention data. 100 is the better',
          ),
        source: type('string').describe('The source where the augementation data came from'),
        versionNumber: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Vesion of this augmentation data. This field is to avoid updating entity with old data. ',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublishV2AttractionsIdVideos: t.procedure
    .input(
      type({
        id: 'string',
        'embedUrl?': type('string').describe('The url of the embeded video'),
        licensingInformation: LicensingInformationSchema,
        source: SourceSchema,
        url: type('string').describe('The url of the video'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublishV2Entitlements: t.procedure.input(EntitlementSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPublishV2Events: t.procedure.input(EventSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPublishV2EventsId: t.procedure
    .input(
      type({
        id: 'string',
        changes: type(ChangeSchema)
          .array()
          .describe('List of changes to apply to the related entity'),
        relatedEntityId: type('string').describe(
          'Id of the entity to apply the augmentation data.',
        ),
        relatedEntityType: type("'event' | 'attraction' | 'venue'").describe(
          'The type of the entity to apply the augmentation data.',
        ),
        'score?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            'The confidence (%) level of the accuracy of this augmention data. 100 is the better',
          ),
        source: type('string').describe('The source where the augementation data came from'),
        versionNumber: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Vesion of this augmentation data. This field is to avoid updating entity with old data. ',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublishV2EventsIdVideos: t.procedure
    .input(
      type({
        id: 'string',
        'embedUrl?': type('string').describe('The url of the embeded video'),
        licensingInformation: LicensingInformationSchema,
        source: SourceSchema,
        url: type('string').describe('The url of the video'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublishV2Extensions: t.procedure.input(ExtensionDataSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPublishV2Venues: t.procedure.input(VenueSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPublishV2VenuesId: t.procedure
    .input(
      type({
        id: 'string',
        changes: type(ChangeSchema)
          .array()
          .describe('List of changes to apply to the related entity'),
        relatedEntityId: type('string').describe(
          'Id of the entity to apply the augmentation data.',
        ),
        relatedEntityType: type("'event' | 'attraction' | 'venue'").describe(
          'The type of the entity to apply the augmentation data.',
        ),
        'score?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            'The confidence (%) level of the accuracy of this augmention data. 100 is the better',
          ),
        source: type('string').describe('The source where the augementation data came from'),
        versionNumber: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Vesion of this augmentation data. This field is to avoid updating entity with old data. ',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
