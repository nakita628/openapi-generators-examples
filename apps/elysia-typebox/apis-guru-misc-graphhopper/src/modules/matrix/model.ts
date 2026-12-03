import { t, type UnwrapSchema } from 'elysia'
import { MatrixRequestSchema, SymmetricalMatrixRequestSchema } from '../../components/schemas'

export const MatrixModel = {
  getMatrixQuery: t.Object({
    point: t.Optional(t.Array(t.String())),
    from_point: t.Optional(t.Array(t.String())),
    to_point: t.Optional(t.Array(t.String())),
    point_hint: t.Optional(t.Array(t.String())),
    from_point_hint: t.Optional(t.Array(t.String())),
    to_point_hint: t.Optional(t.Array(t.String())),
    snap_prevention: t.Optional(t.Array(t.String())),
    curbside: t.Optional(t.Array(t.UnionEnum(['any', 'right', 'left'], { default: undefined }))),
    from_curbside: t.Optional(
      t.Array(t.UnionEnum(['any', 'right', 'left'], { default: undefined })),
    ),
    to_curbside: t.Optional(t.Array(t.UnionEnum(['any', 'right', 'left'], { default: undefined }))),
    out_array: t.Optional(t.Array(t.String())),
    vehicle: t.Optional(
      t.UnionEnum(
        ['car', 'bike', 'foot', 'hike', 'mtb', 'racingbike', 'scooter', 'truck', 'small_truck'],
        { default: 'car' },
      ),
    ),
    fail_fast: t.Optional(t.Boolean({ default: true })),
    turn_costs: t.Optional(t.Boolean({ default: false })),
  }),
  postMatrixBody: t.Union([MatrixRequestSchema, SymmetricalMatrixRequestSchema]),
  calculateMatrixBody: t.Union([MatrixRequestSchema, SymmetricalMatrixRequestSchema]),
  getMatrixSolutionParams: t.Object({ jobId: t.String() }),
} as const

export type MatrixModel = { [k in keyof typeof MatrixModel]: UnwrapSchema<(typeof MatrixModel)[k]> }
