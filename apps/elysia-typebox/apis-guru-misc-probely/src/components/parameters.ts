import { t } from 'elysia'
import { FindingSeveritySchema, FindingStateSchema, IdSchema, ScanStatusSchema } from './schemas'

export const AssigneeParamsSchema = t.Array(t.String())

export const FindingBulkReportParamsSchema = t.String()

export const FindingSeverityParamsSchema = FindingSeveritySchema

export const FindingStateParamsSchema = FindingStateSchema

export const IdParamsSchema = IdSchema

export const JiraIssueTypeIdParamsSchema = t.String({ example: '10003', readOnly: true })

export const JiraProjectIdParamsSchema = t.String({ example: '10001', readOnly: true })

export const LabelParamsSchema = t.Array(t.String())

export const OrderingParamsSchema = t.String({ example: '-changed' })

export const PageParamsSchema = t.Integer({ maximum: 9007199254740991, example: 1 })

export const PageLengthParamsSchema = t.Integer({ maximum: 9007199254740991, default: 10 })

export const ScanDateParamsSchema = t.Date()

export const ScanIdParamsSchema = t.Array(t.String())

export const ScanStartedParamsSchema = t.Array(t.Date())

export const ScanStatusParamsSchema = ScanStatusSchema

export const SearchParamsSchema = t.String()

export const TargetIdParamsSchema = IdSchema
