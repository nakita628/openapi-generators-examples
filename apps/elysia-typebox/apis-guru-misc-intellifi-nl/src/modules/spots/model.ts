import { t, type UnwrapSchema } from 'elysia'
import { ResponseEnvelopeSchema, SpotGetSchema } from '../../components/schemas'

export const SpotsModel = {
  getSpotsQuery: t.Object({
    after: t.Optional(t.Date()),
    after_id: t.Optional(t.String()),
    before: t.Optional(t.String()),
    before_id: t.Optional(t.String()),
    from: t.Optional(t.String()),
    from_id: t.Optional(t.String()),
    id_only: t.Optional(t.Boolean({ default: false })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    populate: t.Optional(t.String()),
    results_only: t.Optional(t.Boolean({ default: false })),
    select: t.Optional(t.String()),
    sort: t.Optional(t.String({ default: '-id' })),
    until: t.Optional(t.String()),
    until_id: t.Optional(t.String()),
    timeout_s: t.Optional(t.Number()),
    id: t.ReadonlyOptional(
      t.String({
        example: '5b7d6cbd7503c445552a1664',
        description: 'Unique identifier for resource.',
        readOnly: true,
      }),
    ),
    time_created: t.ReadonlyOptional(
      t.String({
        example: '2018-08-30T09:51:59.737Z',
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was created.',
        readOnly: true,
      }),
    ),
    time_updated: t.ReadonlyOptional(
      t.String({
        example: '2018-08-30T09:51:59.737Z',
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was updated.',
        readOnly: true,
      }),
    ),
    is_online: t.ReadonlyOptional(
      t.Boolean({
        example: true,
        description: 'Whether or not this resource is actively connected to the Brain.',
        readOnly: true,
      }),
    ),
    request_counter: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 73807,
        description: 'The total number of HTTP requests that this resource has done.',
        readOnly: true,
      }),
    ),
    serial_number: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1337,
        description:
          "This is the fixed and unique spot number. It's assigned during the production process and used to identify an individual device during its lifetime.",
        readOnly: true,
      }),
    ),
  }),
  getSpotsResponse200: t.Intersect([
    ResponseEnvelopeSchema,
    t.Object({ results: t.Optional(t.Array(SpotGetSchema)) }),
  ]),
  getSpotByIdParams: t.Object({ id: t.String() }),
  updateSpotParams: t.Object({ id: t.String() }),
  getSpotSetsByIdParams: t.Object({ id: t.String() }),
  addSpotSetParams: t.Object({ id: t.String() }),
  getSpotSetByIdParams: t.Object({ id: t.String(), setId: t.String() }),
  updateSpotSetParams: t.Object({ id: t.String(), setId: t.String() }),
} as const

export type SpotsModel = { [k in keyof typeof SpotsModel]: UnwrapSchema<(typeof SpotsModel)[k]> }
