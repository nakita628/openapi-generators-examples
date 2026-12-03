import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  GetBusinessItemByIdParams: t.Object({ id: t.String() }),
  GetBusinessItemByIdQuery: t.Object({
    LaidPaper: t.Optional(
      t.UnionEnum(['StatutoryInstrument', 'ProposedNegative'], { default: undefined }),
    ),
  }),
  GetProceduresByIdV1Params: t.Object({ id: t.String() }),
  GetProposedNegativeStatutoryInstrumentsQuery: t.Object({
    Name: t.Optional(t.String()),
    RecommendedForProcedureChange: t.Optional(t.Boolean()),
    DepartmentId: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 })),
    LayingBodyId: t.Optional(t.String({ pattern: '^[a-zA-Z0-9]{8}$' })),
    Skip: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 })),
    Take: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 })),
  }),
  GetProposedNegativeStatutoryInstrumentByIdParams: t.Object({ id: t.String() }),
  GetBusinessItemsByProposedNegativeStatutoryInstrumentIdParams: t.Object({ id: t.String() }),
  GetStatutoryInstrumentsQuery: t.Object({
    Name: t.Optional(t.String()),
    StatutoryInstrumentType: t.Optional(
      t.UnionEnum(['DraftAffirmative', 'DraftNegative', 'MadeAffirmative', 'MadeNegative'], {
        default: undefined,
      }),
    ),
    ScheduledDebate: t.Optional(t.Boolean()),
    MotionToStop: t.Optional(t.Boolean()),
    ConcernsRaisedByCommittee: t.Optional(t.Boolean()),
    ParliamentaryProcessConcluded: t.Optional(
      t.UnionEnum(['NotConcluded', 'Concluded'], { default: undefined }),
    ),
    DepartmentId: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 })),
    LayingBodyId: t.Optional(t.String({ pattern: '^[a-zA-Z0-9]{8}$' })),
    House: t.Optional(t.UnionEnum(['Commons', 'Lords'], { default: undefined })),
    Skip: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 })),
    Take: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 })),
  }),
  GetStatutoryInstrumentByIdParams: t.Object({ id: t.String() }),
  GetBusinessItemsByStatutoryInstrumentIdParams: t.Object({ id: t.String() }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
