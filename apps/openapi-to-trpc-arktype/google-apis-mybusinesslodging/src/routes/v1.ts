import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccessibilitySchema,
  ActivitiesSchema,
  BusinessSchema,
  ConnectivitySchema,
  FamiliesSchema,
  FoodAndDrinkSchema,
  GetGoogleUpdatedLodgingResponseSchema,
  GuestUnitFeaturesSchema,
  GuestUnitTypeSchema,
  HealthAndSafetySchema,
  HousekeepingSchema,
  LivingAreaSchema,
  LodgingMetadataSchema,
  LodgingSchema,
  ParkingSchema,
  PetsSchema,
  PoliciesSchema,
  PoolsSchema,
  PropertySchema,
  ServicesSchema,
  SustainabilitySchema,
  TransportationSchema,
  WellnessSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'readMask?': 'string',
      }),
    )
    .output(LodgingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'updateMask?': 'string',
        'accessibility?': AccessibilitySchema.describe(
          'Physical adaptations made to the property in consideration of varying levels of human physical ability.',
        ),
        'activities?': ActivitiesSchema.describe(
          'Amenities and features related to leisure and play.',
        ),
        'allUnits?': GuestUnitFeaturesSchema.describe(
          'Output only. All units on the property have at least these attributes.',
        ),
        'business?': BusinessSchema.describe(
          'Features of the property of specific interest to the business traveler.',
        ),
        'commonLivingArea?': LivingAreaSchema.describe(
          'Features of the shared living areas available in this Lodging.',
        ),
        'connectivity?': ConnectivitySchema.describe(
          'The ways in which the property provides guests with the ability to access the internet.',
        ),
        'families?': FamiliesSchema.describe(
          'Services and amenities for families and young guests.',
        ),
        'foodAndDrink?': FoodAndDrinkSchema.describe(
          'Meals, snacks, and beverages available at the property.',
        ),
        'guestUnits?': type(GuestUnitTypeSchema)
          .array()
          .describe('Individual GuestUnitTypes that are available in this Lodging.'),
        'healthAndSafety?': HealthAndSafetySchema.describe(
          'Health and safety measures implemented by the hotel during COVID-19.',
        ),
        'housekeeping?': HousekeepingSchema.describe(
          'Conveniences provided in guest units to facilitate an easier, more comfortable stay.',
        ),
        'metadata?': LodgingMetadataSchema.describe('Required. Metadata for the lodging.'),
        'parking?': ParkingSchema.describe('Parking options at the property.'),
        'pets?': PetsSchema.describe('Policies regarding guest-owned animals.'),
        'policies?': PoliciesSchema.describe('Property rules that impact guests.'),
        'pools?': PoolsSchema.describe(
          'Swimming pool or recreational water facilities available at the hotel.',
        ),
        'property?': PropertySchema.describe(
          "General factual information about the property's physical structure and important dates.",
        ),
        'services?': ServicesSchema.describe(
          'Conveniences or help provided by the property to facilitate an easier, more comfortable stay.',
        ),
        'someUnits?': GuestUnitFeaturesSchema.describe(
          'Output only. Some units on the property have as much as these attributes.',
        ),
        'sustainability?': SustainabilitySchema.describe(
          'Sustainability practices implemented at the hotel.',
        ),
        'transportation?': TransportationSchema.describe(
          'Vehicles or vehicular services facilitated or owned by the property.',
        ),
        'wellness?': WellnessSchema.describe(
          'Guest facilities at the property to promote or maintain health, beauty, and fitness.',
        ),
      }),
    )
    .output(LodgingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameGetGoogleUpdated: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'readMask?': 'string',
      }),
    )
    .output(GetGoogleUpdatedLodgingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
