import { t, type UnwrapSchema } from 'elysia'

export const PositionsModel = {
  postPositionsBody: t.Form({
    category: t.UnionEnum(['Experience', 'Education', 'Awards', 'Affiliations', 'Portfolio'], {
      default: undefined,
    }),
    end_date: t.Optional(t.String()),
    organization: t.String(),
    organization_size: t.Optional(
      t.UnionEnum(
        [
          'Self-employed',
          '2 - 9 Employees',
          '10 - 49 Employees',
          '50 - 99 Employees',
          '100 - 499 Employees',
          '500 - 999 Employees',
          '1000 - 4999 Employees',
          '5000+ Employees',
          "Don't Know",
        ],
        { default: undefined },
      ),
    ),
    position: t.Optional(
      t.UnionEnum(
        [
          'Executive Management (C-level)',
          'VP-level Executive',
          'Manager / Director / Supervisor',
          'Systems Development',
          'Software Development',
          'Web Developer',
          'IT Consultant',
          'Technical Support',
          'Sales',
          'Other technology related',
          'Other non-technology related',
          'Student',
          'Retired',
        ],
        { default: undefined },
      ),
    ),
    role: t.String(),
    start_date: t.String(),
    summary: t.Optional(t.String()),
    url: t.Optional(t.String()),
  }),
  deletePositionsByIDParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  patchPositionsByIDParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  patchPositionsByIDBody: t.Form({
    category: t.UnionEnum(['Experience', 'Education', 'Awards', 'Affiliations', 'Portfolio'], {
      default: undefined,
    }),
    end_date: t.Optional(t.String()),
    organization: t.String(),
    organization_size: t.Optional(
      t.UnionEnum(
        [
          'Self-employed',
          '2 - 9 Employees',
          '10 - 49 Employees',
          '50 - 99 Employees',
          '100 - 499 Employees',
          '500 - 999 Employees',
          '1000 - 4999 Employees',
          '5000+ Employees',
          "Don't Know",
        ],
        { default: undefined },
      ),
    ),
    position: t.Optional(
      t.UnionEnum(
        [
          'Executive Management (C-level)',
          'VP-level Executive',
          'Manager / Director / Supervisor',
          'Systems Development',
          'Software Development',
          'Web Developer',
          'IT Consultant',
          'Technical Support',
          'Sales',
          'Other technology related',
          'Other non-technology related',
          'Student',
          'Retired',
        ],
        { default: undefined },
      ),
    ),
    role: t.String(),
    start_date: t.String(),
    summary: t.Optional(t.String()),
    url: t.Optional(t.String()),
  }),
} as const

export type PositionsModel = {
  [k in keyof typeof PositionsModel]: UnwrapSchema<(typeof PositionsModel)[k]>
}
