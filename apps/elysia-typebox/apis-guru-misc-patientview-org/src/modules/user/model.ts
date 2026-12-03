import { t, type UnwrapSchema } from 'elysia'
import { ObservationHeadingSchema } from '../../components/schemas'

export const UserModel = {
  getAvailableObservationHeadingsParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAvailableObservationHeadingsResponse200: t.Array(ObservationHeadingSchema, {
    uniqueItems: false,
  }),
  getObservationsByCodesParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getObservationsByCodesQuery: t.Object({
    code: t.Array(t.String(), { uniqueItems: false }),
    limit: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    offset: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    orderDirection: t.String(),
  }),
  getObservationsByCodeParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    code: t.String(),
  }),
  getPatientEnteredObservationsByCodeParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    code: t.String(),
  }),
  getPatientEnteredObservationHeadingsParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPatientEnteredObservationHeadingsResponse200: t.Array(ObservationHeadingSchema, {
    uniqueItems: false,
  }),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
