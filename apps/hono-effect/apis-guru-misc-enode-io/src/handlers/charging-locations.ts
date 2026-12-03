import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const chargingLocationsHandler = new Hono()
  .get('/charging-locations', (c) => { throw new Error('Not implemented') })
  .post(
    '/charging-locations',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Charging Location ID',
            jsonSchemaExamples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
            readOnly: true,
          }),
          latitude: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Latitude in degrees',
              jsonSchemaExamples: [59.911491],
            }),
          ),
          longitude: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Longitude in degrees',
              jsonSchemaExamples: [10.757933],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'User-supplied name for the Charging Location',
              jsonSchemaExamples: ['Home'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/charging-locations/:chargingLocationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ chargingLocationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/charging-locations/:chargingLocationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ chargingLocationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/charging-locations/:chargingLocationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ chargingLocationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
