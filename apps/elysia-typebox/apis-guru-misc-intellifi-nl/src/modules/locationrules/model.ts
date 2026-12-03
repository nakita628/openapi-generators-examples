import { t, type UnwrapSchema } from 'elysia'
import { LocationRuleSchema, ResponseEnvelopeSchema } from '../../components/schemas'

export const LocationrulesModel = {
  getLocationRulesQuery: t.Object({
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
    label: t.Optional(
      t.String({
        example: 'Foo Bar',
        description:
          'A name or a label for this resource. This is used in the user interface, may be empty.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['allow', 'disallow', 'disappeared', 'debounce'], {
        description:
          'The type of location rule to be applied.\nAllow: items at `conditions.from_location` can only move to `conditions.to_location` and locations allowed in other `allow` rules (destination whitelist).\nDisallow: items at `conditions.from_location` cannot be moved to `conditions.to_location` and locations disallowed in other `disallow` rules (destination blacklist).\nDisappeared: items disappearing at `conditions.from_location` will be moved to `parameters.location` after `parameters.time_s` seconds.\nDebounce: items moves from `conditions.from_location` (and optionally to `conditions.to_location`) will be debounced with a period of `parameters.time_s` seconds, for a maximum of `parameters.max_periods` periods.\n',
        default: undefined,
      }),
    ),
    enabled: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether this rule should be in effect (`true`) or on hold (`false`).',
      }),
    ),
  }),
  getLocationRulesResponse200: t.Intersect([
    ResponseEnvelopeSchema,
    t.Object({ results: t.Optional(t.Array(LocationRuleSchema)) }),
  ]),
  getLocationRuleByIdParams: t.Object({ id: t.String() }),
  updateLocationRuleParams: t.Object({ id: t.String() }),
  deleteLocationRuleParams: t.Object({ id: t.String() }),
} as const

export type LocationrulesModel = {
  [k in keyof typeof LocationrulesModel]: UnwrapSchema<(typeof LocationrulesModel)[k]>
}
