import { t, type UnwrapSchema } from 'elysia'
import { CodeSchema, LookupTypeSchema } from '../../components/schemas'

export const PatientmanagementModel = {
  getPatientManagementDiagnosesResponse200: t.Array(CodeSchema, { uniqueItems: false }),
  getPatientManagementLookupTypesResponse200: t.Array(LookupTypeSchema, { uniqueItems: false }),
  getPatientManagementParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    identifierId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  savePatientManagementParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    identifierId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  savePatientManagementSurgeriesParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    identifierId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type PatientmanagementModel = {
  [k in keyof typeof PatientmanagementModel]: UnwrapSchema<(typeof PatientmanagementModel)[k]>
}
