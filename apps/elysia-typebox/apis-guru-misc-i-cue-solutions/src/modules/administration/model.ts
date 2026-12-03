import { t, type UnwrapSchema } from 'elysia'
import { EntityResponseSchema, MethodDtoSchema } from '../../components/schemas'

export const AdministrationModel = {
  getAdministrationEntityHeaders: t.Object({ token: t.Optional(t.String()) }),
  getAdministrationEntityResponse200: t.Array(EntityResponseSchema),
  putAdministrationEntityHeaders: t.Object({ token: t.Optional(t.String()) }),
  postAdministrationEntityHeaders: t.Object({ token: t.Optional(t.String()) }),
  postAdministrationEntityResponse200: t.String({ format: 'uuid' }),
  deleteAdministrationEntityByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteAdministrationEntityByIdHeaders: t.Object({ token: t.Optional(t.String()) }),
  postAdministrationFileToJsonHeaders: t.Object({ token: t.Optional(t.String()) }),
  postAdministrationFileToJsonBody: t.Form({
    File: t.File(),
    Periodicity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getAdministrationModelHeaders: t.Object({ token: t.Optional(t.String()) }),
  getAdministrationModelResponse200: t.Array(MethodDtoSchema),
  postAdministrationModelHeaders: t.Object({ token: t.Optional(t.String()) }),
  getAdministrationModelByEntityIdParams: t.Object({
    entityId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getAdministrationModelByEntityIdHeaders: t.Object({ token: t.Optional(t.String()) }),
  getAdministrationModelByEntityIdResponse200: t.Array(MethodDtoSchema),
  postAdministrationModelByEntityIdParams: t.Object({
    entityId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postAdministrationModelByEntityIdHeaders: t.Object({ token: t.Optional(t.String()) }),
  postAdministrationPlanningLevelLockHeaders: t.Object({ token: t.Optional(t.String()) }),
  deleteAdministrationPlanningLevelByEntityIdByIdParams: t.Object({
    entityId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteAdministrationPlanningLevelByEntityIdByIdHeaders: t.Object({
    token: t.Optional(t.String()),
  }),
  postAdministrationTokenHeaders: t.Object({ token: t.Optional(t.String()) }),
  postAdministrationTokenResponse200: t.String({ format: 'uuid' }),
  putAdministrationUserHeaders: t.Object({ token: t.Optional(t.String()) }),
  postAdministrationUserHeaders: t.Object({ token: t.Optional(t.String()) }),
  postAdministrationUserResponse200: t.String({ format: 'uuid' }),
  putAdministrationUserLockHeaders: t.Object({ token: t.Optional(t.String()) }),
  getAdministrationUserByEntityIdParams: t.Object({
    entityId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getAdministrationUserByEntityIdHeaders: t.Object({ token: t.Optional(t.String()) }),
  deleteAdministrationUserByEntityIdByIdParams: t.Object({
    entityId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteAdministrationUserByEntityIdByIdHeaders: t.Object({ token: t.Optional(t.String()) }),
} as const

export type AdministrationModel = {
  [k in keyof typeof AdministrationModel]: UnwrapSchema<(typeof AdministrationModel)[k]>
}
