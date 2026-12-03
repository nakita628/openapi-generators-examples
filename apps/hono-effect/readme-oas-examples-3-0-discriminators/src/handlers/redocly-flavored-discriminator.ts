import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { BaseVehicleSchema } from '../components'

export const redoclyFlavoredDiscriminatorHandler = new Hono().patch(
  '/redocly-flavored-discriminator',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        vehicle: Schema.optionalKey(BaseVehicleSchema),
        some_other_property: Schema.String.pipe(
          Schema.withDecodingDefault(Effect.succeed('default-value')),
        ).annotate({
          description:
            'Some other property that should render alongside the discriminated property',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
