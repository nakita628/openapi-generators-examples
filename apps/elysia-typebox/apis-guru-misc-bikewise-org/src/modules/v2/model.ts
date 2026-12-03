import { t, type UnwrapSchema } from 'elysia'

export const V2Model = {
  GETVersionIncidentsFormatQuery: t.Object({
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    occurred_before: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    occurred_after: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    incident_type: t.Optional(
      t.UnionEnum(
        ['crash', 'hazard', 'theft', 'unconfirmed', 'infrastructure_issue', 'chop_shop'],
        { default: undefined },
      ),
    ),
    proximity: t.Optional(t.String()),
    proximity_square: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
    query: t.Optional(t.String()),
  }),
  GETVersionIncidentsIdFormatParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GETVersionLocationsFormatQuery: t.Object({
    occurred_before: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    occurred_after: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    incident_type: t.Optional(
      t.UnionEnum(
        ['crash', 'hazard', 'theft', 'unconfirmed', 'infrastructure_issue', 'chop_shop'],
        { default: undefined },
      ),
    ),
    proximity: t.Optional(t.String()),
    proximity_square: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
    query: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    all: t.Optional(t.Boolean()),
  }),
  GETVersionLocationsMarkersFormatQuery: t.Object({
    occurred_before: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    occurred_after: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    incident_type: t.Optional(
      t.UnionEnum(
        ['crash', 'hazard', 'theft', 'unconfirmed', 'infrastructure_issue', 'chop_shop'],
        { default: undefined },
      ),
    ),
    proximity: t.Optional(t.String()),
    proximity_square: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
    query: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    all: t.Optional(t.Boolean()),
  }),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
