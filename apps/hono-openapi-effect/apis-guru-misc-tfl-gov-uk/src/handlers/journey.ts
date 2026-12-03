import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema,
  TflApiPresentationEntitiesModeSchema,
} from '../components'

export const journeyHandler = new Hono()
  .get(
    '/Journey/JourneyResults/:from/to/:to',
    describeRoute({
      deprecated: false,
      operationId: 'Journey_JourneyResults',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema,
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema,
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema,
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  TflApiPresentationEntitiesJourneyPlannerItineraryResultSchema,
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Perform a Journey Planner search from the parameters specified in simple types',
      tags: ['Journey'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ from: Schema.String, to: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          via: Schema.optionalKey(Schema.String),
          nationalSearch: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          date: Schema.optionalKey(Schema.String),
          time: Schema.optionalKey(Schema.String),
          timeIs: Schema.optionalKey(Schema.Literals(['Arriving', 'Departing'])),
          journeyPreference: Schema.optionalKey(
            Schema.Literals(['LeastInterchange', 'LeastTime', 'LeastWalking']),
          ),
          mode: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          accessibilityPreference: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'NoRequirements',
                    'NoSolidStairs',
                    'NoEscalators',
                    'NoElevators',
                    'StepFreeToVehicle',
                    'StepFreeToPlatform',
                  ]),
                ),
              ),
            ),
          ),
          fromName: Schema.optionalKey(Schema.String),
          toName: Schema.optionalKey(Schema.String),
          viaName: Schema.optionalKey(Schema.String),
          maxTransferMinutes: Schema.optionalKey(Schema.String),
          maxWalkingMinutes: Schema.optionalKey(Schema.String),
          walkingSpeed: Schema.optionalKey(Schema.Literals(['Slow', 'Average', 'Fast'])),
          cyclePreference: Schema.optionalKey(
            Schema.Literals([
              'None',
              'LeaveAtStation',
              'TakeOnTransport',
              'AllTheWay',
              'CycleHire',
            ]),
          ),
          adjustment: Schema.optionalKey(Schema.String),
          bikeProficiency: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['Easy', 'Moderate', 'Fast']))),
            ),
          ),
          alternativeCycle: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          alternativeWalking: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          applyHtmlMarkup: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          useMultiModalCall: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          walkingOptimization: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          taxiOnlyTrip: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          routeBetweenEntrances: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          useRealTimeLiveArrivals: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          calcOneDirection: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Journey/Meta/Modes',
    describeRoute({
      deprecated: false,
      operationId: 'Journey_Meta',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesModeSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesModeSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesModeSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesModeSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of all of the available journey planner modes',
      tags: ['Journey'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
