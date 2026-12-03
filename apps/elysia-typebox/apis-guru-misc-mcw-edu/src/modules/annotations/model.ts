import { t, type UnwrapSchema } from 'elysia'

export const AnnotationsModel = {
  getTermAccIdsUsingGETParams: t.Object({
    rgdId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getAnnotationCountByAccIdUsingGETParams: t.Object({
    accId: t.String(),
    includeChildren: t.Boolean(),
  }),
  getAnnotationCountByAccIdAndSpeciesUsingGETParams: t.Object({
    accId: t.String(),
    includeChildren: t.Boolean(),
  }),
  getAnnotationCountByAccIdAndObjectTypeUsingGETParams: t.Object({
    accId: t.String(),
    includeChildren: t.Boolean(),
    objectType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getAnnotsByRefrerenceUsingGETParams: t.Object({
    refRgdId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getAnnotationsByRgdIdUsingGETParams: t.Object({
    rgdId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getAnnotationsByRgdIdAndOntologyUsingGETParams: t.Object({
    rgdId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ontologyPrefix: t.String(),
  }),
  getAnnotationsByAccIdAndRgdIdUsingGETParams: t.Object({
    accId: t.String(),
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getAnnotationsUsingGETParams: t.Object({
    accId: t.String(),
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    includeChildren: t.Boolean(),
  }),
} as const

export type AnnotationsModel = {
  [k in keyof typeof AnnotationsModel]: UnwrapSchema<(typeof AnnotationsModel)[k]>
}
