import { t, type UnwrapSchema } from 'elysia'
import {
  AquiferDemandSchema,
  AquiferMaterialSchema,
  AquiferProductivitySchema,
  AquiferSubtypeSchema,
  AquiferVulnerabilitySchema,
  QualityConcernSchema,
  WaterUseSchema,
} from '../../components/schemas'

export const AquiferCodesModel = {
  aquiferCodesDemandListQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  aquiferCodesDemandListResponse200: t.Object({
    count: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String({ format: 'uri' })),
    previous: t.Optional(t.String({ format: 'uri' })),
    results: t.Array(AquiferDemandSchema),
  }),
  aquiferCodesMaterialsListQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  aquiferCodesMaterialsListResponse200: t.Object({
    count: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String({ format: 'uri' })),
    previous: t.Optional(t.String({ format: 'uri' })),
    results: t.Array(AquiferMaterialSchema),
  }),
  aquiferCodesProductivityListQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  aquiferCodesProductivityListResponse200: t.Object({
    count: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String({ format: 'uri' })),
    previous: t.Optional(t.String({ format: 'uri' })),
    results: t.Array(AquiferProductivitySchema),
  }),
  aquiferCodesQualityConcernsListQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  aquiferCodesQualityConcernsListResponse200: t.Object({
    count: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String({ format: 'uri' })),
    previous: t.Optional(t.String({ format: 'uri' })),
    results: t.Array(QualityConcernSchema),
  }),
  aquiferCodesSubtypesListQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  aquiferCodesSubtypesListResponse200: t.Object({
    count: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String({ format: 'uri' })),
    previous: t.Optional(t.String({ format: 'uri' })),
    results: t.Array(AquiferSubtypeSchema),
  }),
  aquiferCodesVulnerabilityListQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  aquiferCodesVulnerabilityListResponse200: t.Object({
    count: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String({ format: 'uri' })),
    previous: t.Optional(t.String({ format: 'uri' })),
    results: t.Array(AquiferVulnerabilitySchema),
  }),
  aquiferCodesWaterUseListQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  aquiferCodesWaterUseListResponse200: t.Object({
    count: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.String({ format: 'uri' })),
    previous: t.Optional(t.String({ format: 'uri' })),
    results: t.Array(WaterUseSchema),
  }),
} as const

export type AquiferCodesModel = {
  [k in keyof typeof AquiferCodesModel]: UnwrapSchema<(typeof AquiferCodesModel)[k]>
}
